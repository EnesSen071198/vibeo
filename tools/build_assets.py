#!/usr/bin/env python3
"""Copy web/index.html into the Android assets: swap Google Fonts links for the bundled fonts and add the document skeleton."""
import pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / "web" / "index.html").read_text(encoding="utf-8")
src = re.sub(r'<link rel="preconnect" href="https://fonts.googleapis.com">\n?', "", src)
src, n = re.subn(r'<link href="https://fonts.googleapis.com/css2[^"]*" rel="stylesheet">', '<link rel="stylesheet" href="fonts/fonts.css">', src)
assert n == 1, "font link not found"
head = '<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>\n'
(root / "app/src/main/assets/index.html").write_text(head + src + "\n</body></html>\n", encoding="utf-8")
print("assets/index.html written")
