# PoE 2 Campaign and Endgame Guide

A browser-based, zone-by-zone checklist for permanent rewards in the Path of Exile 2 campaign, plus an endgame guide for patch 1.0.

**Use it:** [Open the live checklist](https://dvdrip.github.io/poe2-campaign-guide/)

## Features

- Sidebar with a page for each part of the game, and how far along you are. On phones it folds into a menu button
- Campaign page with a tab for each of the six acts
- Check off permanent rewards and track passive-point and Spirit totals
- Click a zone row to keep it highlighted and pinned in the header
- Toggle map-piece rewards off for alternate characters
- Progress is saved in the browser's local storage
- Reset a single act, a page or the entire checklist with the reset controls
- Act 2 and Act 3 route notes reflect current area connections
- Endgame pages:
  - **Starting Maps**: tickable steps from T1 to T14 and the Arbiter of Ash
  - **Masters**: Hilda, Doryani and Jado, with their quests and best options
  - **League Mechanics**: which mechanic to do first, which next, and what each one is good for
  - **Conquerors**: the Conquerors of Wraeclast league, from Varric to Sevira and the castle war
  - **T15 and Farming**: the Arbiter of Divinity, Sevira and what to do after
  - **Tips**: waystones, tablets, money, survival and outdated advice

## Editing the endgame guide

All endgame text is in [`endgame.js`](endgame.js). It was written for patch 1.0.1 (29 December 2026), so check it after each major patch. Do not rename step ids: they are how saved ticks are matched. When you publish a change to it, raise the number in `endgame.js?v=3` in `index.html` so browsers do not mix old and new files.

## Run locally

Open [`index.html`](index.html) in a modern browser. No build step or dependencies are required.

## Publishing

GitHub Pages is configured to deploy the repository root from the `master` branch. Push changes to that branch to publish an update.

## Route references

- [Act 2 map and version history](https://www.poe2wiki.net/wiki/Act_2)
- [Act 3 map](https://www.poe2wiki.net/wiki/Act_3)
- [Path of Exile 2 version 1.0.0 notes](https://www.poe2wiki.net/wiki/Version_1.0.0)
