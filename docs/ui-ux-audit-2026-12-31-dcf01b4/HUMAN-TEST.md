# A 15-minute test with eight people

No test with a newcomer is on record for this page, and this audit held none. Every judgement in [AUDIT.md](AUDIT.md) about what a visitor understands is an
expert's reading, not an observation. This sheet is how to find out.

**Who:** four newcomers (could not say who fought at Austerlitz) and four enthusiasts (have read at least one book on the campaign).
**Where:** six on a desktop or laptop, two on their own phone (one newcomer, one enthusiast). One person at a time, one observer, no helper.
**What they see:** two builds, called X and Y and nothing else. X is today's page. Y is the same page with [PR 1, 2 and 3](ROADMAP.md) on a branch. Put both at two
private web addresses before the first session, and have them open in two tabs before each person arrives. Do not say which is new. The results judge the three pull requests
together; they cannot say which of them helped.

**If Y does not exist yet**, use desktops only and load the prototype as Y beforehand (steps at the end). Then the first card must be closed on both builds before the person sits down, because loading the prototype needs it closed. Strike "Began the opening"
from the sheet for that session: nobody was offered it on equal terms.

## Order, fixed in advance

Everyone does tasks 1 and 2 on one build, and task 3 on both. First build and order of the pair are balanced inside each group.

| person | group | device | tasks 1 and 2 on | task 3 order |
|---|---|---|---|---|
| N1 | newcomer | desktop | X | X then Y |
| N2 | newcomer | desktop | Y | Y then X |
| N3 | newcomer | desktop | X | Y then X |
| N4 | newcomer | phone | Y | X then Y |
| E1 | enthusiast | desktop | Y | X then Y |
| E2 | enthusiast | desktop | X | X then Y |
| E3 | enthusiast | desktop | Y | Y then X |
| E4 | enthusiast | phone | X | Y then X |

Two newcomers on each build cannot prove a difference between X and Y. They can show that something is not understood at all, and why.

## What the observer says, word for word

Say only this. If asked a question, answer: "What would you try if I weren't here?" Never name a button, a colour or a place first.

**0:00, one minute.** "This is a page about a battle. I'm testing the page, not you. Please think aloud if it comes naturally. I can't help, but
nothing you do can break it. You can stop whenever you like."

**1:00, task 1, six minutes.** "Use it however you like. I'll stop you after four minutes."
At four minutes, turn the screen away. "Tell me what happened in this battle, as you'd tell a friend." Wait. When they stop: "Anything else?" once.
Turn the screen back. "Show me on the screen where the thing you just described happened."

**7:00, task 2, five minutes.** "Where did General Vandamme's men begin the morning?" When they answer, or after three minutes: "Would you repeat that to a friend as a
fact? Why, or why not?" Write that down first. Only then: "Does the page say anything about it?" Then: "Take me back to what you were looking at before I asked."

**12:00, task 3, two minutes.** (Prepare both pictures in fresh tabs before the person arrives, by the same route, or the two cameras are not comparable: *Explore on my own*, the phase *The Pratzen*, *Play*, and *Pause* at 08:55. Touch nothing else.) Show the first build stopped at 08:55 for 20 seconds. "What is going on here?" Then the second build at 08:55
for 20 seconds. "And here?" Then: "If one of the two had to go, which would you drop? Why?"

**14:00, one minute.** "How confident are you that you could explain this battle to someone? One is not at all, seven is completely." "Was there anything
you wanted to do and couldn't?"

## Blank observation sheet

Copy once for each person. Write their exact words, not your summary.

```
Person ____   group ____   device and browser ______________   build for tasks 1-2 ____   date ________

TASK 1
First thing they pressed or touched: ______________________   after ____ s
Began the opening?  yes / no      finished / left at step ____ / skipped
Pressed Play?  yes / no   after ____ s          Opened a formation?  yes / no
Pauses longer than 5 s (time, what was on screen): ________________________________________________
Wrong turns (pressed X expecting Y): ______________________________________________________________
Their retelling, exact words: _____________________________________________________________________
   ____________________________________________________________________________________________
Said without being asked:   [ ] who fought   [ ] the French went uphill, out of fog or low ground
   [ ] the high ground mattered, and why   [ ] the Allies had left it or were leaving it
   [ ] the Allied army was split or its southern part trapped   [ ] who won
Said and wrong: ___________________________________________________________________________________
What they then pointed to: __________________   is it the place they described?  yes / near / no   after ____ s

TASK 2
Path taken (each press): __________________________________________________________________________
Answer: ___________________________________________________________   after ____ s / none
"As a fact?": exact words: ________________________________________________________________________
Mentioned doubt, a grade or a dispute BEFORE being asked what the page says?  yes / no
Asked what the page says: exact words: ____________________________________________________________
Opened a source?  yes / no
Back to the same moment:   clock kept  y/n    view kept  y/n    steps taken ____    said they were lost  y/n

TASK 3
First build ( __ ) "What is going on here?": ________________________________________________________
   named the attacker  y/n    the direction  y/n    the hill  y/n
Second build ( __ ) "And here?": ____________________________________________________________________
Would drop: ____   because: _______________________________________________________________________

END     Confidence 1-7: ____     Wanted and could not: ____________________________________________
Observer's own guess of what confused them most (keep apart from what they said): _______________________
```

## What counts as success, decided before the first session

| measure | success | how to read it |
|---|---|---|
| Retelling names the climb **and** why the high ground mattered | on Y, both newcomers. On X, write down the count | a gap between X and Y is a hint, not a result |
| Retelling says the Allies had left or were leaving the heights | on Y, at least one newcomer | the same |
| Points to the place they described, within 20 s | 7 of 8 | how many mentioned the hill, and whether those found it, is counted apart |
| Nothing false said about who attacked whom | 7 of 8 | |
| Finds where Vandamme began | 4 of 4 enthusiasts, 2 of 4 newcomers | |
| Mentions doubt before being asked what the page says | 3 of 4 enthusiasts | newcomers: write down, no mark |
| Returns to the same clock and view in at most three steps | 6 of 8 | |
| First look at 08:55 names attacker, direction and hill | compare the four who see Y first with the four who see X first. A gap of two or more is worth following; less is no finding | the second look is helped by the first, so it does not count |

## What each result would change

| if this happens | then |
|---|---|
| Newcomers on X retell the climb and the hill as well as those on Y | the first three pull requests are polish, not rescue. Do PR 4 (the specialist's way back) next, and do not touch the opening |
| Nobody retells why the hill mattered, on either | the picture is not enough: recut the opening ([Later](ROADMAP.md#later-and-why), F-11) before anything else |
| On Y people ask "where is everyone else?" or miss the southern fight | switch "Names: all" on by default, and try B's still frame for Follow |
| On Y people lose their bearings when the view moves | try B's still frame for Follow on large screens ([DIRECTIONS.md](DIRECTIONS.md)). Y already keeps one heading |
| People never find the phases on a phone | PR 5 moves up |
| People press Follow first, or ask what it does | PR 7's button styling is confirmed; if nobody does, drop that half of PR 7 |
| Enthusiasts do not notice A, B, C | the grades need a word, not a letter, on the map; this becomes a new finding |
| Enthusiasts object to the commanders' names | go back to the unit's name on the map, with the commander on hover and in the dossier |
| Nobody mentions fog or light | leave the sky alone; do not fund lighting work |
| Two or more people leave the opening before step 3 | shorten the opening before improving it |

## Real devices: a short checklist for the owner

Emulation is not a device. No run on real hardware is recorded since build `8398b07a` on 28 December 2026, and none of this one. Write down what you see before reading the audit's answers.

**Desktop, 1440p, RTX 4070** (10 minutes)
1. Open the public page in a fresh window at 100% zoom. Seconds until the map appears: ____
2. Press Begin, then Next three times without touching the mouse. After each step: what are you looking at?
3. Explore, press the phase *The Pratzen*, press Play. Watch 08:45 to 09:30 once. Where was Saint-Hilaire, and could you follow him?
4. Press the phase *Olmütz road*. Where on the screen is the fighting?
5. Press `` ` `` for the readout during step 3. Frames a second: ____ Your last runs held 144; if it is clearly lower on a new build, say so before merging.
6. Load the prototype (below) and repeat 3 to 5.

**iPhone** (10 minutes; cool, out of the sun, not charging, low power mode off)
1. Open the page in Safari. Seconds until the map appears: ____
2. Hold it upright. From the first screen, get to 08:45 in the way that comes naturally. What did you press?
3. Play through to 09:30. Where on the screen are the troops? What fills the rest? Did it stutter?
4. Tap Saint-Hilaire's name, open the full dossier, follow one page link, come back. Where are you now?
5. Turn the phone on its side and back while it plays. What changed?
6. Pinch to zoom with two fingers. There is no record of this ever being tried on a real phone.
To compare two builds on the phone, run them minutes apart: its speed has varied with heat.

**Loading the prototype on a desktop.** Open the page and close the first card. Press F12 and choose *Console*. Paste the whole of
[common.js](evidence/prototypes/common.js) and press Enter. Type `window.PA={AZ:75,ui:false}` and press Enter (`ui:false` leaves the buttons as they are: they belong to PR 7, not to Y). Paste the whole of [a.js](evidence/prototypes/a.js) and press Enter. Reload the page to be rid of it.

A screen-reader session is a separate thing and has no recorded result; [the prepared script](../final-stage6-evidence/sr-session.md) still stands.
