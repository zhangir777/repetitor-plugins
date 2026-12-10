# Tokens v3.3.21 — «Пластилин 2.0»

Always bind variables (prelude `fill(n,'accent')`, `sp()`, `rad()`); never paste hex into Figma.
Hex values below are for code and for checking screenshots.

## Colours — collection «Пластилин 2.0 · цвета» 229:8056 (Light 229:8 / Dark 229:9)
| Token | Light | Dark | Use |
|---|---|---|---|
| bg | #f7f1ff | #1a1527 | screen / board background |
| surface | #ffffff | #251f35 | cards |
| surface2 | #ede3ff | #302842 | inner blocks, inputs |
| text | #2a2140 | #f4eeff | main text |
| muted | #7d7393 | #b3a8c8 | secondary text, captions |
| line | #2a2140 8% | #ffffff 8% | dividers, strokes |
| accent | #7b5cff | #9b85ff | primary actions, links, overline |
| onA | #ffffff | #1a1527 | text on accent |
| accent2 | #ffc86b | #ffc255 | yellow (rating, streak) |
| accent3 | #ff9fb2 | #ff8fa5 | pink |
| accent4 | #7fdcc4 | #66cfb3 | mint |
| accent5 | #8ec9ff | #7abdf7 | sky |
| onT | #2a2140 | #1a1527 | text on accent2..5 tiles |
| shadow | #7b5cff 20% | #000 50% | Shadow/Card colour |
| success / danger | #2bae7e / #e5484d | #62cfae / #ff6b6f | statuses |
| skel | #2a2140 7% | #fff 8% | skeleton |
| scrim | #2a2140 40% | #000 65% | overlay under sheets |
| chipOn / chipOnTx | #e4dbff / #4b2fd6 | #9b85ff / #1a1527 | selected chip |
| chipOff / chipOffTx | #ffffff / #2a2140 | #3f3557 / #f4eeff | normal chip |
| pill / pillTx | #ffffff / #2a2140 | #f4eeff / #1a1527 | small pills on colour |
| bubIn | #ffffff | #3a3050 | incoming chat bubble |
| aiBg | #dcd2ff | #b9a8ff | AI cards |
| lessonBg / lessonTx | #ffffff / #2a2140 | #302842 / #f4eeff | lesson card |
| segBg / segOn / segOnTx | #ffffff / #bba6ff / #2e1a99 | #302842 / #9b85ff / #1a1527 | segmented control |

Deco blobs on screens: accent4 at 35% and accent3 at 30% (plain ellipses only; paint opacity <1 inside
instances renders opaque — known Figma quirk).

## Sizes — collection 293:1900 (one mode)
- space: 2 4 6 7 8 10 12 13 14 16 18 20 26 30 34 → `sp(n,'itemSpacing',16)`, `pad(n,8,20,20,20)`
- radius: 2 4 6 12 16 20 22 24 26 28 32 36 56 full(999) → `rad(n,24)`
- Screen 390×844, body padding 8/20/20/20, gap 16, content width 350. Cards radius 24–28, buttons full.

## Text styles (Rubik Bold for headings/numbers, Nunito for the rest)
| prelude name | Style | Font |
|---|---|---|
| Display | Heading/Display | Rubik Bold 36 |
| H1 … H6 | Heading/H1 … H6 | Rubik Bold 32/28/24/22/20/18 |
| NumXL, NumL | Number/XL, Number/L | Rubik Bold 48, 34 |
| BodyL, Paragraph, BodyM, BodyS | Body/L, Body/Paragraph, Body/M, Body/S | Nunito Regular 16/15/15/14 |
| Caption, CaptionS | Caption, Caption/S | Nunito Regular 13, 12 |
| LabelXL … Label2XS | Label/XL … Label/2XS | Nunito ExtraBold 17/16/15/14/13/12 |
| Badge | Badge | Nunito ExtraBold 11 |
| ChipL, Chip | Chip/L, Chip | Nunito SemiBold 16, 14 |
| Overline | Overline | Nunito SemiBold 13 (caps) |

Screen title = H2 (or Display on hero screens). Section titles = Section header component.
Effect style: Shadow/Card (`SHADOW_CARD` in prelude) — only on hand-made surfaces; DS cards already have it.
