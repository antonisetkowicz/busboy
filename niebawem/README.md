# Niebawem

Satyryczny startup z działającym darmowym narzędziem: detektorem i generatorem buzzwordów oraz słownikiem stu fraz po ludzku. Firma nie istnieje i nie zbiera danych.

| Katalog | Zawartość |
| --- | --- |
| `strona/` | Landing page. Statyczne pliki, bez budowania i bez serwera. Otwórz `index.html`. |
| `social/` | Grafiki, rolka, karuzela PDF, `teksty.md`, `plan-publikacji.csv` i podgląd całości w `index.html`. |
| `zrodla/` | Źródła grafik, wideo, dźwięku i sceny 3D. |

Publikacja za darmo: wrzuć zawartość `strona/` na GitHub Pages lub dowolny hosting plików statycznych.

Po zmianie tekstów (w katalogu `zrodla/`):

```sh
node render.js grafiki   # PNG
node render.js rolka     # MP4
python3 pdf.py           # karuzela do LinkedIna
node teksty.js           # CSV i Markdown z plan.js
```

Scena 3D: `blender_scena.py` (pakiet `bpy` z PyPI), potem `obrazy.py KATALOG_RENDEROW`.

Czcionki Sofia Sans i Sofia Sans Extra Condensed: licencja SIL OFL 1.1 (`strona/fonts/OFL.txt`). Rendery i dźwięk powstały od zera na potrzeby projektu.
