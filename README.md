# PoE 2 Campaign and Endgame Guide

A browser-based, zone-by-zone checklist for permanent rewards in the Path of Exile 2 campaign, plus an endgame guide for patch 1.0.

**Use it:** [Open the live checklist](https://dvdrip.github.io/poe2-campaign-guide/)

## Features

- Campaign tabs for all six acts
- Check off permanent rewards and track passive-point and Spirit totals
- Click a zone row to keep it highlighted and pinned in the header
- Toggle map-piece rewards off for alternate characters
- Progress is saved in the browser's local storage
- Reset a single act or the entire checklist with the reset controls
- Act 2 and Act 3 route notes reflect current area connections
- Endgame tab:
  - **Route**: tickable steps from the first map to the Arbiter of Divinity
  - **Conquerors**: the Conquerors of Wraeclast league, from Varric to Sevira and the castle war
  - **Mechanics**: which mechanic to do first, which next, and what each one is good for
  - **Tips**: waystones, tablets, money, survival and outdated advice

## Editing the endgame guide

All endgame text is in [`endgame.js`](endgame.js). It was written for patch 1.0.1 (29 December 2026), so check it after each major patch. Do not rename step ids: they are how saved ticks are matched.

## Run locally

Open [`index.html`](index.html) in a modern browser. No build step or dependencies are required.

## Publishing

GitHub Pages is configured to deploy the repository root from the `master` branch. Push changes to that branch to publish an update.

## Route references

- [Act 2 map and version history](https://www.poe2wiki.net/wiki/Act_2)
- [Act 3 map](https://www.poe2wiki.net/wiki/Act_3)
- [Path of Exile 2 version 1.0.0 notes](https://www.poe2wiki.net/wiki/Version_1.0.0)
