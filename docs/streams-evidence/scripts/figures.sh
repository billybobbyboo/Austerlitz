#!/bin/bash
# The pictures in fig/: crops of the captures with lines and labels drawn over them, nothing else. Usage: bash docs/streams-evidence/scripts/figures.sh CAPTURES
# red: drawn in world.js today. purple: the first reader. orange: the second. blue: today's watercourses (ZABAGED).
C=$1; H=$(cd "$(dirname "$0")" && pwd); F=$H/../fig; cut() { python3 -I "$H/cut.py" "$C" "$@" --q 84 --nolabel | sed 's/ from.*//'; }; L=drawn,today,read:reading-1.json,read:reading-2.json,villages
cut cad -592600 -1173000 -585600 -1163600 "$F/01-overview-1825-26.jpg" --px 5.5 --lines $L --title "The Goldbach and its brooks, cadastre of 1825-26 (CUZK), each sheet by its own frame"
cut cad -588600 -1166100 -586900 -1164200 "$F/02-girzikowitz-1826.jpg" --px 1.7 --lines $L --title "Girzikowitz, 1826"
cut cad -590100 -1167400 -588500 -1165500 "$F/03-puntowitz-1825.jpg" --px 1.7 --lines $L --title "Puntowitz and the Ricka's mouth, 1825-26"
cut cad -590800 -1169300 -589200 -1167100 "$F/04-kobelnitz-1825.jpg" --px 1.8 --lines $L --title "Kobelnitz and its pond, 1825"
cut cad -591300 -1170600 -589800 -1168800 "$F/05-pheasantry-1825.jpg" --px 1.5 --lines $L --title "The pheasantry's two channels and the castle, 1825"
cut cad -592400 -1172700 -590500 -1170900 "$F/06-telnitz-1825.jpg" --px 1.6 --lines $L --title "Telnitz, 1825"
cut imp -593600 -1175300 -587400 -1171200 "$F/07-telnitz-to-the-meres-1825-26.jpg" --px 4.4 --fix 30,0 --lines $L --title "From Telnitz and Augezd to the meres, 1825-26 (joined picture)"
cut imp -588500 -1164300 -585200 -1161100 "$F/08-bosenitz-santon-1826.jpg" --px 2.6 --fix 45,-14 --lines $L --title "Bosenitz and the Santon, 1826 (joined picture)"
cut cad -590900 -1166300 -589000 -1163600 "$F/09-schlapanitz-1826.jpg" --px 2 --lines $L --title "Schlapanitz, 1826"
cut cad -589700 -1168700 -586600 -1166900 "$F/10-pratzen-1825-26.jpg" --px 2.4 --lines $L --title "The brook of Pratzen, 1825-26"
cut cad -588300 -1166300 -584800 -1164500 "$F/11-blasowitz-1826.jpg" --px 2.6 --lines $L --title "The brook of Blasowitz, 1826"
cut imp -590800 -1171200 -587200 -1168500 "$F/12-hollow-south-of-the-pratzeberg-1825-26.jpg" --px 2.6 --fix 70,0 --lines drawn,today,villages --title "The hollow where BROOKS[2] is drawn, 1825-26 (joined picture)"
cut cad -584400 -1169200 -582100 -1166200 "$F/13-krzenowitz-1826.jpg" --px 2.2 --lines $L --title "Krzenowitz, 1826"
cut II -586300 -1172300 -577500 -1166600 "$F/14-littawa-1836-52.jpg" --px 6 --lines $L --title "The Littawa, Second Military Survey, 1836-52 (CENIA)"
python3 -I "$H/figures-first-survey.py" "$C" "$F"; du -ch "$F"/*.jpg | tail -1
