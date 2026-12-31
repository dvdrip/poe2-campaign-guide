# Waystone

A campaign and endgame checklist for Path of Exile 2: every permanent reward in the campaign, then what to do in maps and in which order. Tick things off and it remembers where you were.

### [Open the guide](https://dvdrip.github.io/waystone/)

![League Mechanics page, with the Abyss and Delirium setup](docs/league-mechanics.png)

Written for patch 1.0.1 and the Conquerors of Wraeclast league, for players who already know the game. The endgame is built around one farm: Abyss with Delirium, on three tablets and without city maps. You don't need to install anything or make an account.

## What's in it

| Page | What it covers |
|---|---|
| Campaign | The zones in all six acts, with the passives, Spirit, resistances and other permanent rewards you can miss |
| Endgame Route | The whole path in order: T1 maps, Abyss, the Arbiter of Ash, Delirium, T15, the Arbiter of Divinity, Sevira and your everyday farm |
| Masters | Hilda, Doryani and Jado: who to use when, their quests and the options to take |
| League Mechanics | The Abyss and Delirium setup, which tablet and waystone modifiers to look for, both trees, and what to run when you are short on something |
| Conquerors | The 1.0 league, from Varric to Sevira and the castle war |
| Tips | Waystones, tablets, money, and old advice that 1.0 made wrong |

![Campaign page, Act 1](docs/campaign.png)

## Good to know

- Click a zone to mark where you are. The Campaign page shows it at the top.
- Playing an alt? "Alt: skip map pieces" hides the four map pieces in Act 4.
- Every step has one checkbox. Other pages that mention it link to it.
- Your ticks are saved in your browser only. Clearing site data deletes them, and they don't follow you to another device.

## Changing the guide

It is plain HTML and JavaScript with no build step. Open `index.html` in a browser to run it.

| File | What's in it |
|---|---|
| `endgame.js` | The text for the endgame pages, except page names and a few headings and short lines |
| `index.html` | The campaign data, page names, those headings and lines, layout and code |
| `icons/` | Game icons, downloaded from [PoE2DB](https://poe2db.tw/). Write `{abyss} Abyss` in the endgame text to show `icons/abyss.webp` before the word. Mechanic headings, Masters and their options use the file that matches their name, so Mighty Prey uses `mighty-prey.webp` |

- **Never rename or reuse a step id** (`a1`, `g1`, `n4`). Saved ticks are matched by id, so players would lose theirs.
- **Changed `endgame.js`?** Raise the number after `endgame.js?v=` in `index.html`, or browsers may keep showing the old text.
- **Publishing:** GitHub Pages serves the `master` branch, so merging a pull request puts it live.

## Sources

The endgame sources are linked at the bottom of each endgame page. The route notes for Acts 2 and 3 come from the PoE 2 Wiki: [Act 2](https://www.poe2wiki.net/wiki/Act_2), [Act 3](https://www.poe2wiki.net/wiki/Act_3) and the [1.0.0 notes](https://www.poe2wiki.net/wiki/Version_1.0.0).

This is an unofficial fan project, not affiliated with or endorsed by Grinding Gear Games.

## License

[MIT](LICENSE) for the code and text. The images in `icons/` and the game art shown in `docs/` belong to Grinding Gear Games and are not covered by it.

Report security problems [privately](SECURITY.md), not in an issue.
