// Endgame guide content. Edit the text here; index.html only draws it.
// Ids are saved in the browser, so never rename one: players would lose ticks.
// The same id on two pages is on purpose (g3, g7, g16, g17, g21, g23): one tick counts on both.
// g25 and g27 were used in an earlier version. Do not use them again.
const ENDGAME = {
  updated: 'Written for patch 1.0.1 (Conquerors of Wraeclast), 29 December 2026',

  // [phase title, when, intro, [[id, what to do, how / why, important?]]]
  maps: [
    ['First maps', 'T1 to T5', 'Kill the map boss and leave. Full clearing pays badly until the Atlas tree is going.', [
      ['g1', 'Cap fire, cold and lightning res at 75%', 'You leave Act 6 with a -60% penalty. Run plain waystones until this is fixed.', 1],
      ['g2', 'Talk to Doryani in the Ziggurat Refuge', 'He gives you your first waystone. He also sells more, and restocks every time you level.'],
      ['g3', 'Kill Hilda\'s first Great Beast', 'Her camp is just south-west of where you start. Take Mighty Prey: 25% chance for a map boss to become Powerful, and those are what drop higher waystones.', 1],
      ['g4', 'Complete your first Precursor Tower', 'The Fortress rises out of the ground. That is your main quest from here on.', 1],
      ['g5', 'Clear the Ancient Gateway', 'Opens the Fortress maps. The ones with an icon give Atlas points. Ordinary maps give none.'],
      ['g6', 'Take the three Eons nodes first', 'Eons of Domination, Contamination and Escalation. More waystones, and the good tablets start dropping.'],
      ['g7', 'Claim the Last Bastion and pick a faction', 'A few maps east of the Ziggurat. Do it early, troops are produced by the hour. Details on the Conquerors page.']
    ]],
    ['Into the Fortress', 'T6 to T10', 'Put your highest waystones into Powerful boss maps. Use the junk ones to travel.', [
      ['g8', 'Visit the Burning Monolith', 'Gives you the quest for both Gateways.'],
      ['g9', 'Western Gateway, then the Western Enigma Chamber', 'Count Geonor drops the first Crisis Fragment. It is guaranteed, so use the lowest tier the map accepts.'],
      ['g10', 'Eastern Gateway, then the Eastern Enigma Chamber', 'Doryani drops the second one. The third is already in the door.'],
      ['g11', 'Take Mutating Monsters and Adaptive Biology', 'They unlock after a Gateway, so keep two points spare. Tougher rares, better loot.'],
      ['g12', 'Get chaos res to 40-50%', 'Energy shield builds need this most. Chaos does double damage to ES.'],
      ['g13', 'Third Ascendancy: Trial of the Sekhemas', 'Level 60+ Djinn Barya, three floors. Easier than the ten-round Trial of Chaos for most builds.', 1],
      ['g14', 'Kill the Arbiter of Ash', 'You can retry the quest version as often as you like. If it walls you, go and farm gear, then come back.', 1]
    ]],
    ['Park in T11', 'T11 to T14', 'Do not sprint to T15. T11 is area level 75, which already drops most of the gear you want. Finish the build here.', [
      ['g15', 'Get chaos res close to 75%', 'T11 and up is where people start dying to things they never saw.', 1],
      ['g16', 'Cleanse one Corrupted Nexus for Doryani', 'Look for the red, root-covered areas. Take Stitch the Flesh for an extra revive in every map.'],
      ['g17', 'Take the three Warlord castles', 'Fight the battles on the way on T1 waystones: 750 supplies each instead of about 3,500 on T15.'],
      ['g18', 'Commit to one league mechanic', 'One, not four. The League Mechanics page says which. Fill its tree before you start another.', 1]
    ]]
  ],

  late: [
    ['Finish the story', 'T15', 'The Halls are one death and out. Bring a waystone with as few modifiers as you can.', [
      ['g19', 'Fourth Ascendancy: kill Zarokh', 'Level 75+ Djinn Barya, four floors. Bring 30% movement speed boots and honour resistance relics.', 1],
      ['g20', 'Patriarch Halls and Matriarch Halls', 'Origin Spark from one, Origin Cradle from the other. Do not sell them yet.'],
      ['g21', 'Kill the Arbiter of Divinity', 'Combine Spark and Cradle at the Precursor Reactor, then take the Core up the Origin Tower.', 1],
      ['g22', 'Grab the free passive point', 'Site of the Chosen, at the foot of the Origin Tower. No monsters, just click the mote. Every character can take it. Hardcore and SSF may still be waiting for theirs.', 1],
      ['g23', 'Kill Sevira', 'Put the three Signets in the Sanguar Sanctuary. Loot the vault before you leave. After this, each castle your faction holds adds 1% item rarity to your maps.', 1]
    ]],
    ['Now you farm', 'T15+', 'The story is done and the game opens up. Finish the Masters too, Jado last.', [
      ['g24', 'Fill the core Atlas tree', '75 points and you get every node. If you are short, run more Fortress maps with an icon.'],
      ['g26', 'Find the three Citadels', 'Go in a straight line and finish every tower you pass, they reveal the beams. One fragment from each opens another Arbiter of Ash.']
    ]]
  ],

  mastersIntro: [
    'Only one Master works at a time. Swapping is free, so change before every map if you like.',
    'Each step of a Master\'s quest gives a point and opens the next row of options. A finished board has four active.',
    'Order: Hilda first, one point in Doryani when you pass a Nexus, Jado last.'
  ],

  // [name, when, why, [[label, text]], [[option, what it does]], [[id, step, how, important?]]]
  masters: [
    ['Hilda', 'First', 'The climbing Master. More Powerful bosses means more high waystones, so she is on from your first maps.', [
      ['Where', 'Her campsite, just south-west of where you start.'],
      ['Use her', 'Going up tiers, farming rares, stacking tablets.']
    ], [
      ['Mighty Prey', '25% chance for map bosses to become Powerful. Take this first.'],
      ['Breeding Season', '15% more rare monsters, with more modifiers on them.'],
      ['Ancient Inscriptions', 'tablets are 8% stronger for each different type in the map.'],
      ['Gutting and Skinning', '5% chance of an extra unique from pinnacle bosses.']
    ], [
      ['g3', 'First Great Beast', 'Do this right after your first map.', 1],
      ['n1', 'Second Great Beast', 'Needs a T5 waystone.'],
      ['n2', 'Third Great Beast', 'Needs T10.'],
      ['n3', 'Fourth Great Beast', 'Needs T15. That finishes her board.']
    ]],
    ['Doryani', 'One point early, the rest later', 'The safety Master. If you keep dying, switch to him.', [
      ['Where', 'Corrupted Nexuses, in the red, root-covered parts of the Atlas.'],
      ['Use him', 'Hard maps, bosses, hunting Citadels.']
    ], [
      ['Stitch the Flesh', 'one extra revive in every map, up to six in total. Take this first.'],
      ['Improved Calibration', 'prefixes or suffixes on your waystones are 25% stronger.'],
      ['Hidden Patterns', '10% chance to open nearby maps when you finish one.'],
      ['Head of the Snake', '25% chance of an extra unique from pinnacle bosses, but no revives in those fights.']
    ], [
      ['g16', 'Cleanse your first Corrupted Nexus', 'Worth a detour for the revive alone.', 1],
      ['n4', 'Cleanse two more', 'Three in total.'],
      ['n5', 'Kill the Immured Fury', 'It has a minimap icon now. That finishes his board.']
    ]],
    ['Jado', 'Last', 'The loot Master. Great board, nasty quest: die once in any of his four maps and the map is gone.', [
      ['Where', 'The Sealed Vault, near where you start.'],
      ['Use him', 'Uniques, strongboxes, tablet farming.']
    ], [
      ['In The Wrong Hands', 'Powerful Map Bosses drop one more unique.'],
      ['Trove Seekers', 'double the rare chests, and strongboxes are unique more often.'],
      ['Keen Appraisal', '50% more Exceptional Items.'],
      ['Secrets of the Azmeri', 'kill a possessed monster and you get its spirit for a while.']
    ], [
      ['n6', 'Sealed Vault', 'Go in with a build that does not die. Same for the next three.'],
      ['n7', 'Jade Isles', ''],
      ['n8', 'Sacred Reservoir', ''],
      ['n9', 'Derelict Mansion', 'That finishes his board.']
    ]]
  ],

  // Conquerors of Wraeclast, 1.0 league only. Steps g7, g17 and g23 are also on other pages, so a tick shows on both.
  league: {
    phases: [
      ['During the campaign', 'Acts 1 to 5', 'Varric has a mission in every act. Gold hires troops, supplies pay for missions.', [
        ['w1', 'Free Varric in Clearfell', 'Kill the Court Guards around the caravan and open it. Then empty the supplies cache in the Grelwood.'],
        ['w2', 'Unlock his reforging bench', 'Summon him in the Mausoleum of the Praetor and beat the Sanguar Acolyte.'],
        ['w3', 'Do his mission in each new town', 'Ardura Caravan, Ziggurat Encampment, Kingsmarch, then The Hideaway. Open the treasury before you leave, every time.']
      ]],
      ['Build the army', 'First maps', 'Never take an even fight. Check who is winning on the <a href="https://exilesbase.com/poe2/castles" target="_blank" rel="noopener">live castle map</a> before you pick a side.', [
        ['g7', 'Claim the Last Bastion and pick a faction', 'Take whoever holds the most castles today, not whoever looks coolest. All three armies are similar. The rarity bonus is what differs.', 1],
        ['w4', 'Build for better troops, not faster hiring', 'The cheap route for each faction is in the table below.', 1],
        ['w5', 'Empty the bastion every visit', 'About 10,000 gold per 1,000 power. Outposts on the Atlas charge 25,000 and never restock.'],
        ['w6', 'Buy Veterans and Elites at outposts', '+50% and +100% power for one slot. Slots are what you run out of.']
      ]],
      ['The Sovereign of Silas', 'Once your build is steady', 'Three castles, then the boss. Do this once whatever you farm.', [
        ['g17', 'Take the three Warlord castles', 'Rathmire, Lazarin and Morukoa, any order. In each one: kill the Warlord, open the vault, free the Commander, take the Signet.', 1],
        ['w7', 'Put your three Commanders to work', 'They run maps for you while you play. Front slots melee, back slots ranged, add a spare waystone. They bring items, no gold or supplies.'],
        ['g23', 'Kill Sevira', 'Sanguar Sanctuary, area level 80. The troop battle before her is rough, so save up. Unlimited revives in softcore. Take the vault key and loot the vault before you leave.', 1]
      ]],
      ['After Sevira', 'T15+', 'You already get the faction rarity. The rest is optional.', [
        ['w8', 'Farm a set of Signets', 'Win battles on T15 or higher until Beckon Warlord shows up. Burning battlegrounds always give one. Then clear that castle again.'],
        ['w9', 'Price check before you fight her again', 'A set of Signets often sells for more than her drops. If in doubt, sell.'],
        ['w10', 'Attack a faction castle', 'Only if you like it. The big ones need hundreds of thousands of power, which is days of production.']
      ]]
    ],
    tables: [
      ['First buildings', ['Faction', 'Build this', 'Supplies'], [
        ['Maraketh', 'Spearfighter Garrison I, then Red Guard Barracks I', '4,400'],
        ['Karui', 'Jade Quarry I, then Naval Outpost I and II', '10,800'],
        ['Ezomyte', 'Barracks II, then III', '16,000']
      ]],
      ['What a battle costs', ['Waystone', 'Supplies'], [
        ['T1', '750'], ['T5', '946'], ['T10', '1,639'], ['T13', '2,552'], ['T15', '3,529'], ['T16', '4,174']
      ]]
    ],
    tips: [
      'Bring 2.5 to 3 times the enemy\'s power. Winning big costs you far fewer troops.',
      'Four melee in front, four ranged behind. If a unit shows a minus sign, move it.',
      'Kill the archers yourself. Then stand between the enemy and your troops.',
      'Battle going badly? Leave or use the retry button. You get every troop back.',
      'Stack a lot of three troop types instead of a few of ten.',
      'Troops that block ranged attacks take 75% less from arrows. Those go in front.',
      'Low on supplies? Look for War Supplies maps around the three castles. Item rarity on the waystone and tablets makes the chests bigger, rarity on your gear does not seem to.',
      'Regular battlegrounds scale to your army. Drop to a T1 waystone when they get too hard.'
    ]
  },

  // [what you are missing, go here]
  picker: [
    ['Resists, rings, amulets', 'Breach'],
    ['Currency, and your build is weak', 'Expedition'],
    ['Currency, and your build is fine', 'Abyss'],
    ['Waystones', 'Powerful bosses + Hilda'],
    ['A cheap unique', 'Ritual'],
    ['An amulet anoint', 'Delirium'],
    ['Experience', 'Breach'],
    ['Nothing, I just hit hard', 'Boss rushing']
  ],

  // [id, tick text, name, when, why it sits here, [[label, text]]]
  mechanics: [
    ['g21', 'Arbiter of Divinity dead', 'The Fortress', 'From your first tower', 'Not optional. It is the only place the core Atlas points come from, and those points make everything below pay more.', [
      ['Start', 'Finish any Precursor Tower.'],
      ['Pays', 'The 75-point Atlas tree.'],
      ['Mistake', 'Running every icon map. There are far more points than you need, so skip the nasty ones.']
    ]],
    ['g23', 'Sevira dead', 'Conquerors castles', 'Alongside the Fortress', 'Do the questline once even if you hate it. The rarity is permanent for the league and works in every map.', [
      ['Start', 'The Last Bastion, east of the Ziggurat. Full walkthrough on the Conquerors page.'],
      ['Pays', '1% item rarity per castle your faction holds. There are 100 castles, so this gets big.'],
      ['Mistake', 'Farming Sevira on repeat without checking prices. A set of Signets often costs more than she drops.']
    ]],
    ['h3', 'The Aberration dead', 'Expedition', 'Day one, T1 and up', 'Best first farm. It works in white and magic maps, needs no tablets, and shows you the reward before you fight for it.', [
      ['Start', 'Go to the Ruins of Kingsmarch, south-east. Do the four quest logbooks in order: Makoru, Vorana, Uhtred, Olroth.'],
      ['Pays', 'Raw currency, runes and logbooks you can sell.'],
      ['Later', 'Grand Expeditions pay a lot and are some of the hardest maps in the game. Not yet.'],
      ['Mistake', 'Spending farmed logbooks before the four quest bosses are dead. They fill most of the Expedition tree.']
    ]],
    ['h4', 'Vessel of Kulemak dead', 'Abyss', 'T11 for bones, T15 for profit', 'Best second farm. If your build is already strong you can open with this instead of Expedition.', [
      ['Start', 'Well of Souls, east. Follow the cracks, every map on them has an Abyss.'],
      ['Pays', 'Omens, Desecrated Bones and raw Divines.'],
      ['Setup', 'Three Abyss tablets with increased Abyssal Depths. Clear the whole Depths and open every coffer, that is where the omens are.'],
      ['Mistake', 'Stacking tablets on it before your gear can take it.']
    ]],
    ['h5', 'Xesht dead', 'Breach', 'When you need jewellery', 'Move this up to first if your resists are a mess. Nothing fixes rings, amulets and belts faster.', [
      ['Start', 'Monastery of the Keepers, south. Feed hiveblood and Wombgifts to the Genesis Tree. You can respec it for free.'],
      ['Pays', 'Jewellery early, catalysts later. Good experience too.'],
      ['Setup', 'Breach tablets with increased hiveblood, any six-modifier map.'],
      ['Mistake', 'Farming for an Absent Amulet. They are far rarer than last league.']
    ]],
    ['h6', 'The Bodach dead', 'Ritual', 'Once early, then T15', 'Do a few early while uniques still sell. Skip it through the middle. Come back for the omens.', [
      ['Start', 'Caer Tarth, west. Save up Tribute for An Audience with the King.'],
      ['Pays', 'Uniques and omens only.'],
      ['Setup', 'Defer the expensive stuff. It comes back cheaper.'],
      ['Mistake', 'Walking into the five-map Rite undergeared. The last fight has five map bosses in it at once.']
    ]],
    ['h7', 'Tangmazu dead', 'Delirium', 'T11 at the earliest', 'Leave it until your clear is fast. Slow builds get nothing out of it except deaths.', [
      ['Start', 'Withered Willow, south-west. Clear the seven-wave Simulacrum for the Raven\'s Reflection.'],
      ['Pays', 'Amulet anoints, jewel crafting and splinters.'],
      ['Setup', 'Three Delirium tablets and a six-modifier map. Hit the rewards on your way to the boss, end the fog after it dies.']
    ]],
    ['h8', 'Atziri dead', 'Vaal Temple', 'Last, or never', 'The easiest one to skip. Quick Atziri runs are fine for a poor character above T10. The giant temple layouts eat days.', [
      ['Start', 'Lira Vaal, north-east. Every map there has crystals.'],
      ['Pays', 'Double corruption, temple currency and the odd huge drop.'],
      ['Mistake', 'Chasing the permanent buffs. You lose them when you die.']
    ]]
  ],

  // [group, [tips]]
  tips: [
    ['Speed', [
      'Boss first, side content after. If you die to a Breach once the boss is dead, the map still counts.',
      'Powerful Map Bosses are the only ones that drop a waystone one tier higher. Never spend your best waystone on a map without one.',
      'Got 30% movement speed on your boots? If not, that is your next purchase.',
      'Upgrade your weapon before anything else that is not a resist.',
      'Do the quest version of every boss first. It is easier and the key is guaranteed.'
    ]],
    ['Waystones', [
      'Every modifier on a waystone takes away a revive. At six, the first death ends the map. Stay at five or fewer until you stop dying.',
      'Three of one tier make one of the next at the Forgemaster\'s Bench.',
      'Ran out? Doryani sells them one tier below your best clear.',
      'T16 only comes from corrupting a T15. It can go badly, so never gamble your last one.',
      'Read the modifiers. Reduced recovery, minus max res and penetration are the usual killers. Reroll them.'
    ]],
    ['Tablets', [
      'They go in the Map Device next to the waystone. Ten uses each. Use them.',
      'Overseer tablets make the map boss Powerful. Those are your waystone sustain.',
      'Leave a mechanic\'s tablets out while you are still on its questline. They only slow you down.'
    ]],
    ['Money', [
      'Sell stackables the same day: essences, catalysts, omens, spare waystones, Emotions. Prices do not wait for you.',
      'Stackables go on the Currency Exchange. Gear goes in a Merchant\'s Tab with Ange, and it sells while you are offline.',
      'Spend Exalts on gear now. Hold Divines until you have a farm that makes them back.',
      'Filter will not load? 1.0.0c renamed some items and broke old ones. Follow NeverSink on the official site and it updates by itself. Start on Semi-Strict.',
      'Boss rushing: finish the Ritual and Breach quests, then keep An Audience with the King and a Breachstone in your inventory so their spots show on the Atlas. Any waystone, kill the boss, leave, sell the drops.'
    ]],
    ['Staying alive', [
      'A death costs 10% of a level. Past 90 that hurts more than a slow map ever will.',
      'These are lost on one death: Patriarch Halls, Matriarch Halls, Sealed Vault, Jade Isles, Sacred Reservoir, Derelict Mansion.',
      'Swapping Masters is free. Hilda to climb, Doryani when you keep dying.'
    ]],
    ['Old advice to ignore', [
      '"Kill the Arbiter of Divinity five times to finish the Fortress." Removed in 1.0.',
      '"Stack increased waystones on tablets for more boss fragments." Only the waystone\'s own drop chance counts now.',
      '"Do the interludes." Gone. Acts 5 and 6 replaced them.',
      'Any Atlas tree with 300 points on it. The tree is 75 now.'
    ]]
  ],

  sources: [
    ['GGG 1.0.0 patch notes', 'https://pathofexile2.com/community/post/683'],
    ['Exiles Base: Atlas order (Fubgun, Ronarray, Redviles)', 'https://exilesbase.com/blog/poe2-atlas-progression-1-0'],
    ['Exiles Base: 17 farms compared', 'https://exilesbase.com/blog/poe2-farming-strategies-1-0'],
    ['Exiles Base: every passive point', 'https://exilesbase.com/blog/poe2-all-passive-points'],
    ['Exiles Base: army and castles', 'https://exilesbase.com/blog/poe2-conquerors-army-and-castles'],
    ['AllThingsHow: Sevira', 'https://allthings.how/path-of-exile-2-sevira/'],
    ['mmojugg: league quest walkthrough', 'https://www.mmojugg.com/news/poe2-conquerors-of-wraeclast-guide.html'],
    ['Domistae: endgame guide', 'https://domistae.github.io/poe2-leveling/poe2_endgame_guide.html'],
    ['Maxroll: Atlas tips (Zizaran)', 'https://maxroll.gg/poe2/getting-started/atlas-tips-and-tricks'],
    ['Maxroll: Trials of Ascendancy', 'https://maxroll.gg/poe2/getting-started/trials-of-ascendancy']
  ]
};
