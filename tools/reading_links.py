"""The readings' addresses, generated (the December 2026 roadmap's PR 3; docs/audit-2026-12/AUDIT.md MA-05, MA-08).

build.py puts the table reading_links() returns at app.js's /*READING_LINKS*/ marker: for each reading a claim of narrative.js or a plotted
position of app.js (POS_BASIS, and since 24 December 2026 POS_AREA, each with the reading
that puts the formation elsewhere) names (rd), the addresses of the pages it was read on, taken from the registers that record the reading. No address is typed here or anywhere else in the
sources: each comes from a register, by the first of three rules that gives one.

 1. The addresses printed on the reading's own source line. Only those of the scan the line names first: a second work or edition on the same
    line (Stutterheim's French original beside the German the claim cites) is not the work cited.
 2. A reading of a work scanned at archive.org whose entry gives the page image by its number alone ("image n480", "images n467-n469",
    "leaf n181"): the step-2 register states the address such a number stands for ("Page images: `https://archive.org/download/<identifier>/
    page/n<k>.jpg`"), and the scan's identifier is the one its Sources table, the reading's line or another reading of the same work gives.
 3. A web page: the address the register's Sources table prints for the work.

An image the registers print at several widths ("n477.jpg", "n477_w1600.jpg") is one page: every reading of it has the one address, the plain form
where a register prints it, else the first in order.

A reading none of them gives an address (Duffy 1977: a lending copy, read on photographs of its pages) has no entry, and the page draws no link.
The result depends on the files alone (sorted, no clock, no network), so that a build repeats byte for byte.
"""
import json, os, re, sys

CITING = ('narrative.js', 'app.js')                                             # a claim's reading (rd), a plotted position's (POS_BASIS, POS_AREA)
REGISTERS = ('docs/step2-evidence/readings.md', 'docs/step4-evidence/readings.md', 'docs/wp15-evidence/readings.md')
ADDRESS = re.compile(r'https?://(?:[^\s)>`;,|]|,(?=/))+')          # a IIIF address holds a comma before a slash
TEMPLATE = re.compile(r'Page images: `([^`]*<identifier>[^`]*<k>[^`]*)`')
LEAF = re.compile(r'\b(?:images?|lea(?:f|ves))\s+n(\d+)(?:\s*[-\u2013]\s*n?(\d+))?')


def addresses(text):
    out = []
    for a in ADDRESS.findall(text):
        a = a.rstrip('.,')
        if a not in out:
            out.append(a)
    return out


def scan(a):
    """(the scan an address belongs to, its image there); a page that is not a scan's is its own scan"""
    for rx in (r'https://archive\.org/download/([^/]+)/page/n(\d+)', r'https://iiif\.archive\.org/iiif/([^$/]+)\$(\d+)/', r'https://gallica\.bnf\.fr/(ark:/\d+/\w+)/f(\d+)'):
        m = re.match(rx, a)
        if m:
            return m.group(1), m.group(2)
    return a, ''


def registers(root='.'):
    """({reading id: {src, line: its source line, text: its entry}}, {work: its row of a Sources table}, the page-image template)"""
    R, W, tmpl = {}, {}, None
    for f in REGISTERS:
        text = open(os.path.join(root, f), encoding='utf-8').read()
        m = TEMPLATE.search(text)
        tmpl = tmpl or (m and m.group(1))
        sec = cur = None
        for l in text.split('\n'):
            m = re.match(r'^### [\w.]+ `([^`]+)`', l)
            if m:
                if m.group(1) in R:
                    sys.exit('reading_links: %s is declared twice (%s)' % (m.group(1), f))
                cur = R[m.group(1)] = {'src': sec, 'text': ''}
            elif l.startswith('#'):
                cur = None
                if re.match(r'^## ', l):
                    m = re.match(r'^## [\w.]+ `([\w.-]+)`', l)
                    sec = m and m.group(1)
            elif cur is not None:
                cur['text'] += l + '\n'
            else:
                m = re.match(r'^\| `?([\w.-]+)`? \| ', l)
                if m and m.group(1) not in ('key',):
                    W.setdefault(m.group(1), l)
    for r in R.values():
        m = re.search(r'^- \*\*source\*\*: ?(.*(?:\n(?!- |#|\n).*)*)', r['text'], re.M)
        r['line'] = m.group(1) if m else ''
        m = re.match(r'`([\w.-]+)`', r['line'])
        if m:
            r['src'] = m.group(1)
    if not tmpl:
        sys.exit('reading_links: no register states what a page image\'s number stands for')
    return R, W, tmpl


def reading_links(root='.'):
    R, W, tmpl = registers(root)
    cited = sorted(set(rid for f in CITING for rid in re.findall(r'\brd:\s*"([^"]+)"', open(os.path.join(root, f), encoding='utf-8').read())))
    item = {}                                                                   # each work's scan, as its Sources row or its readings' addresses give it
    for k, row in W.items():
        m = re.search(r'https://archive\.org/details/([^\s|)]+)', row)
        if m:
            item[k] = m.group(1)
    for rid in sorted(R):
        for a in addresses(R[rid]['line'])[:1]:
            if a.startswith('https://archive.org/download/'):
                item.setdefault(R[rid]['src'], scan(a)[0])
    printed = {}                                                                # each scanned image's one address: the shortest a register prints, the first in order of those
    for r in R.values():
        for a in addresses(r['text']):
            if scan(a)[1] and (scan(a) not in printed or (len(a), a) < (len(printed[scan(a)]), printed[scan(a)])):
                printed[scan(a)] = a
    out = {}
    for rid in cited:
        if rid not in R:
            sys.exit('reading_links: %s cites %s, which no register records' % (' or '.join(CITING), rid))
        r, seen, L = R[rid], set(), []
        for a in addresses(r['line']):
            s = scan(a)
            if s[0] == scan(addresses(r['line'])[0])[0] and s not in seen:
                seen.add(s)
                L.append(a)
        if not L:
            named = re.search(r'archive\.org `([^`]+)`', r['line'])
            it = named.group(1) if named else item.get(r['src'])
            for m in LEAF.finditer(r['line'] or r['text'].replace('\n', ' ')):
                for k in range(int(m.group(1)), int(m.group(2) or m.group(1)) + 1):
                    if it:
                        L.append(tmpl.replace('<identifier>', it).replace('<k>', str(k)))
        if not L and r['src'] in W:
            L = [a for a in addresses(W[r['src']]) if not re.match(r'https?://(?:www\.)?archive\.org/', a)][:1]
        if L:
            out[rid] = [printed.get(scan(a), a) for a in L]
    return out


def table(root='.'):
    s = json.dumps(reading_links(root), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    if '</' in s or '/*' in s:
        sys.exit('reading_links: an address holds a sequence that would end the script or open a comment')
    return s


if __name__ == '__main__':
    if '--table' in sys.argv:                                                   # as build.py writes it (tools/fresh.js, test.js)
        sys.stdout.buffer.write(table().encode('utf-8'))
        sys.exit(0)
    T = reading_links()
    print(json.dumps(T, ensure_ascii=False, indent=1, sort_keys=True))
    print('%d readings with an address, %d addresses' % (len(T), sum(len(v) for v in T.values())), file=sys.stderr)
