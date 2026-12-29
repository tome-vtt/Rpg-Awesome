# RPG Awesome · Tome edition

Open [the local icon review](demo/index.html) in a browser. Choose **Redrawn** or **Cleaned** to compare the original font on the left with the new shapes on the right. **Dice** shows the seven polyhedral dice at common sizes. The review uses local files and includes an unmodified copy of the original WOFF for comparison.

The 650 glyphs include all 495 original character codes and 155 new ones. All 496 original CSS names still work. This review does not publish an npm release.

## Use a glyph

Keep the `fonts` and `css` folders together. Give the button an accessible name and hide the decorative glyph from screen readers.

```html
<link rel="stylesheet" href="css/rpg-awesome.min.css">
<button aria-label="Roll a d20"><i class="ra ra-d20" aria-hidden="true"></i></button>
```

Use `ra-d4`, `ra-d6`, `ra-d8`, `ra-d10`, `ra-d12`, `ra-d20` and `ra-d100` for the seven Tabletop Gaming Icons dice. Retain text labels at small sizes, especially for D10 and D100.

Use `ra-plate-armor` or its alias `ra-armor` for plate armor.

## Fantasy icons

Choose [Fantasy](demo/index.html#fantasy) to review the 26 new icons. Use the `ra-` prefix with each name.

- **Map markers** `camp`, `dungeon`, `tavern`, `portal`, `shrine`, `village`, `cave`
- **Magic** `psychic`, `healing`, `summoning`, `arcane`
- **Weapons** `bow`, `spear`
- **Classes** `mage`, `bard`, `druid`, `ranger`, `paladin`
- **Conditions** `poisoned`, `stunned`, `blessed`, `frightened`, `blinded`
- **Inventory** `backpack`, `chest`, `ring`

## Interface icons

The 12 interface icons occupy U+EB8F through U+EB9A. Use the `ra-` prefix with each name.

- Account, sound and history — `camera`, `volume`, `volume-off`, `history`
- Equipment and drawing — `horse`, `pencil`
- Character and combat — `attributes`, `critical-hit`
- Pathfinder actions — `pf2-action`, `pf2-action-outline`, `pf2-reaction`, `pf2-reaction-outline`

Repeat the action mark for two or three actions. Use its outline for free or spent actions. Use the reaction outline for a spent reaction. Give each control a label that identifies its state.

Open [Interface](demo/index.html#interface) to compare the 12 icons at different sizes.

## Build and verify

Edit the SVG and registry in the sibling artwork checkout at `../rpg-awesome-raw/README.md`. Follow its build instructions to generate the fonts, Sass, CSS and review catalogue. The package now includes WOFF2. Keep `demo/original.woff` fixed for comparison.

[Original toolkit](https://github.com/nagoshiashumari/Rpg-Awesome/tree/b7c987d) · [Credits](NOTICES.md) · [Licence](LICENSE.md)
