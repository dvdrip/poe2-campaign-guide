// Endgame guide content. Edit the text here; index.html only draws it.
// Ids are saved in the browser, so never rename one: players would lose ticks.
// g3, g7, g16, g17, g23, h4 and h7 are also mentioned on Masters, Conquerors or League Mechanics. The checkbox is only on the Endgame Route, the others link to it.
// g2, g18, g25, g27, g31 and g32 were used in an earlier version. Do not use them again.
// Written for one farm: Abyss with Delirium, three tablets, no city maps, played on a Squire Knight. Other mechanics only matter when something is missing.
// Farm numbers come from the creator's own spreadsheet or video, not from articles about them.
// Written for players who know the game: order, thresholds, what pays and what 1.0 changed. No basics.
const ENDGAME = {
  updated: 'Written for patch 1.0.1 (Conquerors of Wraeclast), 31 December 2026',

  // [phase title, when, intro, [[id, what to do, how / why, important?]]]
  route: [
    ['First maps', 'T1 to T5', 'Kill the map boss and leave. Full clearing pays badly until the Atlas tree is going.', [
      ['g1', 'Cap fire, cold and lightning res at 75%', 'Act 6 leaves you at -60%.', 1],
      ['g3', 'Kill Hilda\'s first Great Beast', 'Her camp is just south-west of where you start. Take Mighty Prey: 25% chance for a map boss to become Powerful, and those are what drop higher waystones.', 1],
      ['g4', 'Complete your first Precursor Tower', 'This makes the Fortress appear. It is your main quest from here on.', 1],
      ['g5', 'Clear the Ancient Gateway', 'Opens the Fortress maps. Only the ones with an icon give Atlas points. There are far more points than you need, so skip the hard ones.'],
      ['g6', 'Atlas: waystone nodes, then essences and shrines', 'Take Pathkeepers and Atop the World once you run T6. Use essences to craft your first good gear. Shrines help if your build is weak. Pick up Eons of Domination and Eons of Contamination on the way, because Overseer and Irradiated tablets do not drop without them.'],
      ['g7', 'Claim the Last Bastion and pick a faction', 'A few maps east of the Ziggurat. Do it early, because troops are produced by the hour. Details on the Conquerors page.']
    ]],
    ['Into the Fortress', 'T6 to T10', 'Put your highest waystones into Powerful boss maps. Use the junk ones to travel.', [
      ['g29', 'Start Abyss at the Well of Souls', 'It is in the east. Every map along the cracks has an Abyss, and those maps fill its tree. Use the bones and omens to craft your gear as you climb.', 1],
      ['g8', 'Visit the Burning Monolith', 'Gives you the quest for both Gateways.'],
      ['g9', 'Western Gateway, then the Western Enigma Chamber', 'Count Geonor drops the {ancient-crisis-fragment} Ancient Crisis Fragment. It is guaranteed, so use the lowest tier the map accepts.'],
      ['g10', 'Eastern Gateway, then the Eastern Enigma Chamber', 'Doryani drops the {weathered-crisis-fragment} Weathered Crisis Fragment. The third is already in the door.'],
      ['g11', 'Atlas: Mutating Monsters and Adaptive Biology', 'They unlock after a Gateway, so keep two points spare. Rares get tougher and drop better loot.'],
      ['g12', 'Get chaos res to 40-50%', 'Higher if you are on energy shield.'],
      ['g13', 'Third Ascendancy: Trial of the Sekhemas', 'Level 60+ Djinn Barya, three floors. Easier than the ten-round Trial of Chaos for most builds.', 1],
      ['g14', 'Kill the Arbiter of Ash', 'The quest version has unlimited retries.', 1]
    ]],
    ['Climb to T15', 'T11 to T14', 'Keep climbing while your build can take it, because the top bases and higher gems only drop up there. If you die more often than you clear, stay in T11 and fix your gear first.', [
      ['g15', 'Get chaos res close to 75%', '', 1],
      ['g16', 'Cleanse one Corrupted Nexus for Doryani', 'Look for the red, root-covered areas. Take Stitch the Flesh for an extra revive in every map.'],
      ['g17', 'Take the three Warlord castles', 'Use T1 waystones for the battles on the way. They cost 750 supplies each, instead of about 3,500 on T15.'],
      ['g30', 'Start Delirium at the Withered Willow', 'It is in the south-west. Push a fog bank to 100%, then clear the seven-wave Simulacrum for the Raven\'s Reflection. Start this once you clear maps fast.', 1]
    ]],
    ['Finish the story', 'T15', 'You lose a Halls map if you die once, so use a waystone with as few modifiers as you can.', [
      ['g19', 'Fourth Ascendancy: kill Zarokh', 'Level 75+ Djinn Barya, four floors. Bring 30% movement speed boots and honour resistance relics.', 1],
      ['g20', 'Patriarch Halls and Matriarch Halls', '{origin-spark} Origin Spark from one, {origin-cradle} Origin Cradle from the other. Do not sell them yet.'],
      ['g21', 'Kill the Arbiter of Divinity', 'Combine Spark and Cradle at the Precursor Reactor, then take the Core up the Origin Tower.', 1],
      ['g22', 'Grab the free passive point', 'It is at the Site of the Chosen, at the foot of the Origin Tower. There are no monsters, and every character can take it. In Hardcore and SSF it may not be available yet.', 1],
      ['g23', 'Kill Sevira', 'Put the three {seviras-signet} Signets in the Sanguar Sanctuary. Loot the vault before you leave. After this, each castle your faction holds adds 1% item rarity to your maps.', 1]
    ]],
    ['Farming', 'T15+', 'Finish the Masters too, with Jado last.', [
      ['g24', 'Atlas: finish the core tree', '75 points fill the whole tree. If you are short, run more Fortress maps with an icon.'],
      ['h4', 'Kill the Vessel of Kulemak', 'Tasgul and Vandroth drop {kulemaks-invitation} Kulemak\'s Invitation in the Abyssal Depths. Take it to the Well of Souls.', 1],
      ['h7', 'Kill Tangmazu', 'Put the {ravens-reflection} Raven\'s Reflection in the mirror at the Withered Willow. Every try uses one up.', 1],
      ['g28', 'Atlas: fill the Abyss and Delirium trees', '35 points for Abyss, 31 for Delirium. More Vessel and Tangmazu kills give the last ones. Leave every other league tree empty.', 1],
      ['g26', 'Find the three Citadels', 'Travel in a straight line and finish every tower you pass. Towers reveal the beams that mark Citadels. Each one drops a different Crisis Fragment: {ancient-crisis-fragment} Ancient, {faded-crisis-fragment} Faded or {weathered-crisis-fragment} Weathered. All three open another Arbiter of Ash.'],
      ['g33', 'Set up your everyday farm', 'Two Abyss tablets and one Delirium, with Doryani. <button type="button" data-open="mechanics">See the setup</button>', 1],
      ['g34', 'Farm the maps around a Nexus you cleansed', 'Three Abyss tablets with Jado. Cleansed monsters drop Fracturing Orbs, so save these maps for this setup.']
    ]]
  ],

  mastersIntro: [
    'Only one Master works at a time. Swapping is free, so change before every map if you like.',
    'Each step of a Master\'s quest gives a point and opens the next row of options. A finished board has four active.',
    'Quest order: Hilda first, one point in Doryani when you pass a Nexus, Jado last. Then Doryani for everyday maps and Jado for Cleansed areas.'
  ],

  // [name, when, why, [[label, text]], [[option, what it does]], [[id, step, how, important?]]]
  masters: [
    ['Hilda', 'First', 'Use her for your first maps. She makes more map bosses Powerful, and those drop higher waystones.', [
      ['Where', 'Her campsite, just south-west of where you start.'],
      ['Use her', 'Going up tiers.']
    ], [
      ['Mighty Prey', '25% chance for map bosses to become Powerful. Take this first.'],
      ['Breeding Season', '15% more rare monsters, with more modifiers on them.'],
      ['Ancient Inscriptions', 'tablets are 8% stronger for each different type in the map, so 16% with Abyss and Delirium.'],
      ['Claimed Territories', '45% chance that Overlord\'s Influence and Overlord\'s Domain add twice as much to maps with a Powerful boss. Pick Rogue Exiles in Overlord\'s Domain, because exiles can turn Lichborn on an Abyss.']
    ], [
      ['g3', 'First Great Beast', 'Do this right after your first map.', 1],
      ['n1', 'Second Great Beast', 'Needs a T5 waystone.'],
      ['n2', 'Third Great Beast', 'Needs T10.'],
      ['n3', 'Fourth Great Beast', 'Needs T15. That finishes her board.']
    ]],
    ['Doryani', 'One point early, the rest later', 'Your Master for everyday farming, and the one to switch to if you keep dying.', [
      ['Where', 'Corrupted Nexuses, in the red, root-covered parts of the Atlas.'],
      ['Use him', 'Everyday farming with the first four options below. Swap in the last two for Citadels and bosses.']
    ], [
      ['Stitch the Flesh', 'one extra revive in every map, up to six in total. Take this first.'],
      ['Evolutionary Pressure', 'each modifier on the map adds 2% monster Effectiveness, 1% item rarity and a 3% better chance of modifiers on rares.'],
      ['Improved Calibration', 'prefixes or suffixes on your waystones are 25% stronger.'],
      ['Disengaged Safeties', 'your maps are always irradiated, so you do not need an Irradiated tablet.'],
      ['Hidden Patterns', '10% chance to open nearby maps when you finish one.'],
      ['Head of the Snake', '25% chance of an extra unique from pinnacle bosses, but no revives in those fights.']
    ], [
      ['g16', 'Cleanse your first Corrupted Nexus', 'Go out of your way for this one. Your first point goes into Stitch the Flesh, for the extra revive.', 1],
      ['n4', 'Cleanse two more', 'Three in total.'],
      ['n5', 'Kill the Immured Fury', 'It has a minimap icon now. That finishes his board.']
    ]],
    ['Jado', 'Last', 'Most of his options give more loot. His quest has four maps, and you lose a map if you die in it once.', [
      ['Where', 'The Sealed Vault, near where you start.'],
      ['Use him', 'Cleansed areas with three Abyss tablets.']
    ], [
      ['Partial Translations', 'tablet modifiers are 0 to 40% stronger, rolled per map. This is why he goes with Cleansed areas, where the tablets matter most. Needs the Arbiter of Divinity dead.'],
      ['In The Wrong Hands', 'Powerful Map Bosses drop one more unique.'],
      ['Trove Seekers', 'double the rare chests, and strongboxes are unique more often.'],
      ['Keen Appraisal', '50% more Exceptional Items.'],
      ['Secrets of the Azmeri', 'kill a possessed monster and you get its spirit for a while.']
    ], [
      ['n6', 'Sealed Vault', 'Wait until your build rarely dies. The same goes for the next three.'],
      ['n7', 'Jade Isles', ''],
      ['n8', 'Sacred Reservoir', ''],
      ['n9', 'Derelict Mansion', 'That finishes his board.']
    ]]
  ],

  // Conquerors of Wraeclast, 1.0 league only. Steps g7, g17 and g23 have their checkbox on the Endgame Route.
  league: {
    phases: [
      ['During the campaign', 'Acts 1 to 5', 'Varric has a mission in every act. Gold hires troops, supplies pay for missions.', [
        ['w1', 'Free Varric in Clearfell', 'Kill the Court Guards around the caravan and open it. Then empty the supplies cache in the Grelwood.'],
        ['w2', 'Unlock his reforging bench', 'Summon him in the Mausoleum of the Praetor and beat the Sanguar Acolyte.'],
        ['w3', 'Do his mission in each new town', 'Ardura Caravan, Ziggurat Encampment, Kingsmarch, then The Hideaway. Open the treasury each time before you leave.']
      ]],
      ['Build the army', 'First maps', 'Never take an even fight. Check who is winning on the <a href="https://exilesbase.com/poe2/castles" target="_blank" rel="noopener">live castle map</a> before you pick a side.', [
        ['g7', 'Claim the Last Bastion and pick a faction', 'Pick whoever holds the most castles today. The armies are similar, but the item rarity bonus grows with every castle they hold.', 1],
        ['w4', 'Build for better troops, not faster hiring', 'The cheap route for each faction is in the table below.', 1],
        ['w5', 'Empty the bastion every visit', 'About 10,000 gold per 1,000 power. Outposts on the Atlas charge 25,000 and never restock.'],
        ['w6', 'Buy Veterans and Elites at outposts', 'Veterans have 50% more power and Elites 100% more, for one slot each. Slots are limited.']
      ]],
      ['The Sovereign of Silas', 'Once your build is steady', 'Take three castles, then kill the boss. Do this once, whatever you farm.', [
        ['g17', 'Take the three Warlord castles', 'Rathmire, Lazarin and Morukoa, any order. In each one: kill the Warlord, open the vault, free the Commander, take the Signet.', 1],
        ['w7', 'Put your three Commanders to work', 'They run maps for you while you play. Front slots melee, back slots ranged, add a spare waystone. They bring items, no gold or supplies.'],
        ['g23', 'Kill Sevira', 'Sanguar Sanctuary, area level 80. The troop battle before her is rough, so save up. Unlimited revives in softcore. Take the vault key and loot the vault before you leave.', 1]
      ]],
      ['After Sevira', 'T15+', 'Every castle your faction holds now gives 1% item rarity in all your maps, for the whole league. There are 100 castles. The steps below are optional.', [
        ['w8', 'Farm a set of Signets', 'Win battles on T15 or higher until Beckon Warlord shows up. Burning battlegrounds always give one. If you want one Warlord in particular, clear only that castle and leave the other two up. The beckon then has to bring that one back.'],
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
      'Bring 2.5 to 3 times the enemy\'s power. You lose far fewer troops that way.',
      'Four melee in front, four ranged behind. If a unit shows a minus sign, move it.',
      'Kill the archers yourself. Then stand between the enemy and your troops.',
      'If a battle goes badly, leave or use the retry button. You get every troop back.',
      'Use three troop types in large numbers, not ten types with a few of each.',
      'Troops that block ranged attacks take 75% less from arrows. Those go in front.',
      'If you are low on supplies, look for War Supplies maps around the three castles. Item rarity on the waystone and tablets makes the chests bigger, rarity on your gear does not seem to.',
      'Regular battlegrounds scale to your army. Drop to a T1 waystone when they get too hard.'
    ]
  },

  // [what you are missing, go here]
  picker: [
    ['Resists, rings, amulets', 'Breach'],
    ['Runes and raw currency', 'Expedition'],
    ['One specific unique', 'Ritual'],
    ['A cheap T15 farm', 'Vaal Temple, for Atziri'],
    ['Waystones', 'Powerful bosses + Hilda']
  ],

  // [id, tick text, name, when, why it sits here, [[label, text]]]
  mechanics: [
    ['h4', 'Vessel of Kulemak dead', 'Abyss', 'First tree, from T6', 'It has lots of monsters, gives good experience and drops the bones and omens you craft your gear with. Take every point the cracks give before you go back to the core tree.', [
      ['Start', 'Well of Souls, east. Follow the cracks, every map on them has an Abyss.'],
      ['Pays', 'Omens, Desecrated Bones and raw Divines.'],
      ['Points', 'Maps along the cracks, then 3 for every Vessel kill after the first. The tree takes 35.'],
      ['Tree', 'Balance of Power: Ulaman, for more coffers and cloned rares. Vile Treasures: Omens. Lord of the Pit: effectiveness for each closed pit.'],
      ['Setup', 'See your farm at the top. Clear the whole Depths, open every coffer, and let the last rares clone themselves before you kill them.']
    ]],
    ['h5', 'Xesht dead', 'Breach', 'For resists and jewellery', 'The Genesis Tree makes amulets and belts you cannot get anywhere else, plus catalysts to finish your jewellery. Come here if your resists are a mess.', [
      ['Start', 'Monastery of the Keepers, south. Feed hiveblood and Wombgifts to the Genesis Tree. You can respec it for free.'],
      ['Pays', 'Jewellery early, catalysts later. Good experience too.'],
      ['Points', 'Stronghold maps, then 3 for every Xesht kill after the first.'],
      ['Setup', '{breach} Breach tablets with increased hiveblood, any six-modifier map.'],
      ['Mistake', 'Farming for an Absent Amulet. They are far rarer than last league.']
    ]],
    ['h7', 'Tangmazu dead', 'Delirium', 'Second tree, T11 or higher', 'Run it for your amulet anoint and for jewels. A decent jewel with an Emotion modifier lasts you a long time. Start this once you clear maps fast.', [
      ['Start', 'Withered Willow, south-west. Clear the seven-wave Simulacrum for the Raven\'s Reflection.'],
      ['Pays', 'Amulet anoints, jewel crafting and splinters.'],
      ['Points', 'One per questline map, then more for every Tangmazu kill. The tree takes 31.'],
      ['Tree', 'Recurring Nightmares: take the four extra maps in the fog. Most small passives give 5% more Grand Mirror chance.'],
      ['Setup', 'One {delirium} Delirium tablet next to two {abyss} Abyss ones. Hit the rewards on your way to the boss, end the fog after it dies.']
    ]],
    ['h3', 'The Aberration dead', 'Expedition', 'For runes and currency', 'It pays steady raw currency, but it takes a lot of time and does not fix your gear early on. It works without tablets, so you can run it on a poor character.', [
      ['Start', 'Go to the Ruins of Kingsmarch, south-east. Do the four quest logbooks in order: Makoru, Vorana, Uhtred, Olroth.'],
      ['Pays', 'Raw currency, runes and logbooks you can sell.'],
      ['Points', 'The quest logbooks, then 6 for every Aberration kill.'],
      ['Later', 'Grand Expeditions need T6 or higher, pay a lot and are some of the hardest maps in the game.'],
      ['Watch for', 'The Remnant rune that stops you leeching. It is not highlighted. If your build relies on leech, do not let it spread.'],
      ['Mistake', 'Spending farmed logbooks before the four quest bosses are dead. They fill most of the Expedition tree.']
    ]],
    ['h6', 'The Bodach dead', 'Ritual', 'For one specific unique', 'Ritual pays badly if you only run it now and then. If your build cannot start without one specific unique, do this before Delirium.', [
      ['Start', 'Caer Tarth, west. Save up Tribute for An Audience with the King.'],
      ['Pays', 'Uniques and omens only.'],
      ['Points', 'Maps around Caer Tarth, then 3 for every Bodach kill.'],
      ['Setup', 'Keep 1,000 to 1,500 Tribute after your last reroll, so you can defer something expensive. It comes back cheaper.'],
      ['Mistake', 'Walking into the five-map Rite undergeared. The last fight has five map bosses in it at once.']
    ]],
    ['h8', 'Atziri dead', 'Vaal Temple', 'For a cheap T15 farm', 'Quick Atziri runs cost almost nothing and pay well. Skip the giant layouts, because they take days.', [
      ['Start', 'Lira Vaal, north-east. Every map there has crystals.'],
      ['Setup', 'Jado and T15 maps. The temple must be area level 75 or higher when the Architect dies. Take the Royal Access Chamber, then connect it to Atziri on the next run.'],
      ['Pays', 'Double corruption, temple currency and the odd huge drop.'],
      ['Points', 'Maps around Lira Vaal, then 3 for every Atziri kill. The tree takes 36.'],
      ['Mistake', 'Chasing the permanent buffs. You lose them when you die.']
    ]]
  ],

  // The farm this guide is built for: [name, when, why, [[label, text]]]. No checkbox.
  // Everyday setup and loot: Cscoleslaw's 71-map log. Cleansed setup, loot and the clone tip: Redviles' sheet. Links are in sources.
  combo: ['Your farm: Abyss with Delirium', 'T15, both trees full', 'Three tablets on normal maps, with no cities and no 200% fog to build up. An everyday map costs about 5 Chaos and pays about 2 Divines. Half of them drop no raw Divine, so judge it over 20 maps.', [
    ['Everyday', 'Two {abyss} Abyss tablets and one {delirium} Delirium, with Doryani.'],
    ['In the map', 'Start the mirror and clear every Abyss on your way to the boss. End the fog after it dies.'],
    ['Depths', 'Never skip them. In Cscoleslaw\'s 71-map test, all four Omens of Light came from there. At the end, let the last rares clone themselves before you kill them, because every clone drops its own loot. This needs Ulaman, which is Redviles\' choice. Cscoleslaw\'s test used Amanamu, so its numbers come without the clones.'],
    ['Cleansed', 'Three {abyss} Abyss tablets with Jado, on the maps around a Corrupted Nexus you cleansed. About 3 Divines of loot a map for half a Divine of cost, with a Fracturing Orb every two or three maps.'],
    ['Mirrors', 'A Grand Mirror is a bonus here. Run its maps while they feel easy and leave the rest.'],
    ['Mistake', 'Paying for a second Delirium tablet. Cscoleslaw tried it and did not find the extra splinters worth the price.']
  ]],

  // What to buy for that farm: [name, when, intro, [[icon, tablet, text]], [[label, text]]]. Modifier wording and numbers are PoE2DB's.
  shop: ['Tablet shopping list', 'Before you buy or craft', 'A tablet lasts ten maps, so paying 1 Divine more has to earn you 0.1 Divine more in every map. The everyday test spent about 5 Chaos a map in total, so its tablets cannot have averaged much more than 15 Chaos.', [
    ['abyss', 'Abyss, everyday', 'must have 10 to 20% increased chance to lead to an Abyssal Depths. Then, in this order: Rare Monsters, Monster Rarity, Abyssal Modifiers, four additional Abysses. <b>Too expensive?</b> Depths with Rare Monsters and nothing else, then Depths with a lower roll.'],
    ['abyss', 'Abyss, Cleansed', 'must have Rare Monsters and Monster Rarity. Then Depths, Abyssal Modifiers, four additional Abysses. <b>Too expensive?</b> Rare Monsters with Depths.'],
    ['delirium', 'Delirium', 'must have 15 to 30% increased Stack size of Simulacrum Splinters. Then Rare Monsters, Fracturing Mirrors, Unique Bosses. <b>Too expensive?</b> Run a third Abyss tablet with Depths.']
  ], [
    ['Don\'t overpay', '1 additional random Modifier and 1 additional Rogue Exile. Redviles counts both as extras, so take them when they come cheap. Ignore Effectiveness for each closed Pit, because your Abyss tree already gives it.'],
    ['Search', '<span role="status">Click one to copy it.</span><div class="find"><button type="button" class="copy" aria-describedby="find1">"s ta" "o l"</button> <span id="find1">Abyss with Depths</span></div><div class="find"><button type="button" class="copy" aria-describedby="find2">"s ta" "o l" "r of ra"</button> <span id="find2">Abyss with Depths and Rare Monsters</span></div><div class="find"><button type="button" class="copy" aria-describedby="find3">"s ta" "r of ra" "r rar"</button> <span id="find3">Abyss for Cleansed areas</span></div><div class="find"><button type="button" class="copy" aria-describedby="find4">"m ta" splinter</button> <span id="find4">Delirium with splinters</span></div>'],
    ['Craft', 'Orb of Transmutation, then Augmentation. Good ones get a Regal and Exalts. Use an Alchemy on the bad ones, because it rerolls everything. Three that are still bad make a new rare one at the Forgemaster\'s Bench.']
  ]],

  // Waystones for that farm: [name, when, intro, [[label, text]]]. The targets are Redviles'. The totals add up PoE2DB's bonus for each modifier.
  // What is easy or bad for the Squire is worked out from Ruetoo's build: elemental crit damage, minions with full accuracy, Elemental Weakness as an aura.
  maps: ['Waystone modifiers', 'T15', 'Every modifier that makes a map harder also adds a bonus. Look at two totals: 30% or more Monster Rarity first, then 25% or more monster Effectiveness.', [
    ['Best six', 'Increased Monster Damage, more Monster Life, Extra Fire damage, Armoured, Enfeeble and Ignited Ground. Together that is 66% Monster Rarity and 47% Effectiveness.'],
    ['Skip', 'Reduced Extra Damage from Critical Hits, Monster Elemental Resistances and less effect of Curses, because they cut the Squire\'s damage. Reduced maximum Resistances, elemental Penetration, extra Chaos damage and Break Armour, because they get you killed.'],
    ['Squire', 'Armoured, Evasive and Enfeeble should barely matter to it. It deals elemental damage, minions always have full accuracy, and the curse lands on you. Ignited Ground is free too if you are immune to ignite.'],
    ['Cheap', 'Any T15 with six modifiers, 30% Monster Rarity and nothing from the skip list.'],
    ['Eight', 'Redviles runs eight modifiers. Start with six and go up when the Squire stops dying. It takes 15 seconds to come back. At six you get one spare revive with Doryani\'s Stitch the Flesh and none with Jado.']
  ]],

  // [group, [tips]]
  tips: [
    ['Speed', [
      'Boss first, side content after. The map counts even if you die later.',
      'Powerful Map Bosses are the only ones that drop a waystone one tier higher. Never spend your best waystone on a map without one.',
      'Do the quest version of every boss first. It is easier and the key is guaranteed.'
    ]],
    ['Waystones', [
      'Armour builds: skip elemental penetration, reduced maximum resistances and extra chaos damage. Those three kill you, but you can ignore most of the rest.',
      'With six modifiers, one death ends the map unless you run Doryani with Stitch the Flesh. Until that is enough, stay at five and leave the farm for later.',
      'If you run out, Doryani sells waystones one tier below your best clear.'
    ]],
    ['Tablets', [
      '{overseer} Overseer tablets make the map boss Powerful. Use them to keep getting waystones.',
      'Leave a mechanic\'s tablets out while you are still on its questline. They only slow you down.'
    ]],
    ['Money', [
      'Sell stackables the same day: essences, catalysts, omens, spare waystones, Emotions.',
      'If your loot filter does not load, get the current version. 1.0.0c renamed some items and broke old filters.'
    ]],
    ['Maps you lose if you die once', [
      'Patriarch Halls, Matriarch Halls, Sealed Vault, Jade Isles, Sacred Reservoir, Derelict Mansion.'
    ]],
    ['Old advice to ignore', [
      '"Kill the Arbiter of Divinity five times to finish the Fortress." Removed in 1.0.',
      '"Stack increased waystones on tablets for more boss fragments." Only the waystone\'s own drop chance counts now.',
      '"Do the interludes." Acts 5 and 6 replaced them.',
      'Any Atlas tree with 300 points on it. The tree is 75 now.'
    ]]
  ],

  sources: [
    ['Redviles: Abyss sheet, 30 maps a setup', 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSyu1v9Q_YJn6Jg0fpsD0iH1oqu2RjxHT5GEZK4hC_ERnvCLO4eAIAz3Eq6Cai63AuEokPwwxpK3QLj/pubhtml'],
    ['Redviles: how to farm Abyss', 'https://www.youtube.com/watch?v=WFi_nNA63wE'],
    ['Cscoleslaw: Abyss and Delirium sheet, 71 maps', 'https://docs.google.com/spreadsheets/d/11dOJBdIyx-sEVDESv0Wv_42yuePpZP8Q/edit'],
    ['Cscoleslaw: Abyss and Delirium', 'https://www.youtube.com/watch?v=tbl85Tygfbs'],
    ['Ruetoo: Squire Knight', 'https://www.youtube.com/watch?v=syL5cxlIqXc'],
    ['GGG 1.0.0 patch notes', 'https://pathofexile2.com/community/post/683'],
    ['cArn_: Atlas progression', 'https://www.youtube.com/watch?v=-0t1IxGOc60'],
    ['cArn_: how to stop dying', 'https://www.youtube.com/watch?v=rtsk5lHnR30'],
    ['Fubgun: Atlas and tree guide', 'https://www.youtube.com/watch?v=bWgTECplAQQ'],
    ['Exiles Base: 17 farms compared', 'https://exilesbase.com/blog/poe2-farming-strategies-1-0'],
    ['Exiles Base: every passive point', 'https://exilesbase.com/blog/poe2-all-passive-points'],
    ['Exiles Base: army and castles', 'https://exilesbase.com/blog/poe2-conquerors-army-and-castles'],
    ['AllThingsHow: Sevira', 'https://allthings.how/path-of-exile-2-sevira/'],
    ['mmojugg: league quest walkthrough', 'https://www.mmojugg.com/news/poe2-conquerors-of-wraeclast-guide.html'],
    ['Domistae: endgame guide', 'https://domistae.github.io/poe2-leveling/poe2_endgame_guide.html'],
    ['Maxroll: Atlas tips (Zizaran)', 'https://maxroll.gg/poe2/getting-started/atlas-tips-and-tricks'],
    ['Maxroll: Abyss chest farming (BawLoch)', 'https://maxroll.gg/poe2/currency/abyssal-chest-farming'],
    ['Maxroll: Delirium', 'https://maxroll.gg/poe2/resources/delirium'],
    ['Maxroll: castle rushing (BawLoch)', 'https://maxroll.gg/poe2/currency/conquerors-of-wraeclast-castle-rushing'],
    ['Exiles Base: tablet crafting (BawLoch)', 'https://exilesbase.com/blog/poe2-tablet-farm-1-0'],
    ['PoE2DB: tablet modifiers', 'https://poe2db.tw/us/Tablet'],
    ['PoE2DB: waystone modifiers', 'https://poe2db.tw/us/Waystones'],
    ['Maxroll: Atziri farming (Milkybk_)', 'https://maxroll.gg/poe2/currency/vaal-temple-atziri-farming'],
    ['Maxroll: Ritual (aer0)', 'https://maxroll.gg/poe2/resources/ritual'],
    ['Maxroll: Trials of Ascendancy', 'https://maxroll.gg/poe2/getting-started/trials-of-ascendancy']
  ]
};
