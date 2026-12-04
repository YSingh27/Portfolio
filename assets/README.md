# assets

Fonts used by the generated OG image and app icons (`next/og` / Satori).

`next/font` caches **woff2**, which Satori cannot parse — it accepts only `ttf`,
`otf` and `woff`, with a 500KB budget for the whole image bundle. Full-coverage
JetBrains Mono is 274KB + 270KB = 544KB, over that budget, so these are subsets
of the printable-ASCII range plus the few punctuation glyphs the images use
(24KB total).

Regenerate after a font upgrade:

```bash
pip install fonttools
curl -sLO https://github.com/JetBrains/JetBrainsMono/raw/master/fonts/ttf/JetBrainsMono-Bold.ttf
curl -sLO https://github.com/JetBrains/JetBrainsMono/raw/master/fonts/ttf/JetBrainsMono-Regular.ttf

U='U+0020-007E,U+00A0,U+00B7,U+2013,U+2014,U+2018-201D,U+2022,U+2026,U+2192,U+25B8,U+2588,U+2591-2593,U+203A'
for w in Bold Regular; do
  pyftsubset "JetBrainsMono-$w.ttf" --unicodes="$U" --layout-features='' \
    --no-hinting --desubroutinize --output-file="JetBrainsMono-$w.subset.ttf"
done
rm JetBrainsMono-Bold.ttf JetBrainsMono-Regular.ttf
```

JetBrains Mono is licensed under the SIL Open Font License v1.1 — see `OFL.txt`.
