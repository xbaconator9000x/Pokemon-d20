# Roadmap and acceptance gates

P0 (this revision): public engine, fictional demo, transaction log, CLI local save/load, DM protocol and initial assertions. No full campaign claim.

P1: complete character creation for SRD classes/species/backgrounds, derived modifiers, proficiency and equipment; validate builds; implement full action economy, attack sequences, reactions, opportunity attacks, death timing, resistances, saving throws, condition durations and concentration. Add regression tests and deterministic scenario fixtures.

P2: spell catalog and slots, class features, rests and recovery, inventory transactions, level-up, encounters, companion AI decision contract, world event scheduling and knowledge/relationship updates. No unsupported mechanics hidden behind generic mutation commands.

P3: private campaign save integration (versioned compare-and-swap, backup/recovery, conflict handling), fresh-chat resume test, native rich HUD rendered from state, map and character creation, optional scene art. Test public projection for spoilers and privacy.

P4: original playable adventure with town, dungeon, social encounter, combat, loot and level-up, save/reload mid-fight across fresh sessions, playtest. Measure mechanical discrepancies and fix before calling it production ready.

P1 progress: sourcebook registry and guarded source profile implemented; level-one character draft scores/HP/save proficiencies implemented for 12 core classes. Remaining: legal finalization, all traits/features/choices, gear, spell preparation, source-specific implementations and full action economy. Companion relationship history now supported by validated transaction.

P1 progress: basic opportunity-attack windows, reaction refresh, Dodge, Disengage and saving throws implemented with regression tests. Remaining: other reactions, class features, condition effects, attack sequences, forced movement, spell reactions and precise cover.

## Required first-class expansion: Artificer (2025)
Player requirement: Artificer is the thirteenth playable base class, not an optional stretch goal. Support the published Eberron: Forge of the Artificer version, including all five subclasses (Alchemist, Armorer, Artillerist, Battle Smith, Cartographer), alongside the twelve 2024 PHB classes. Do not require an Eberron setting to select the class. Implement Intelligence-based casting, level progression, magic-item replication and ownership, crafting/tool checks, attunement, subclass resources, autonomous constructs and their turn/action economy, and Flash of Genius reaction windows. Verify each mechanic against the final published rules, not Unearthed Arcana or superseded Tasha's rules. Add full character builder and save/resume regression coverage; do not call the class playable until those gates pass. Official overview: https://www.dndbeyond.com/posts/2106-whats-new-with-the-artificer-in-eberron-forge-of ; subclasses: https://www.dndbeyond.com/posts/2109-forge-your-story-with-5-inventive-artificer .

Campaign is for private personal play. Public engine repository must not contain personal campaign saves or wholesale commercial sourcebook text; private campaign can use lawfully accessible published rules. Do not artificially restrict private gameplay to SRD options.

P1 progress: Artificer is available in the draft builder (source-gated, subclass metadata); typed damage defenses, basic conditions, stand, Second Wind and item transfer implemented. Complete legal builds and Artificer active features remain required. Verify reference details against final books before implementing. Condition duration automation, unconscious target attacks, spell-specific triggers and full class features remain gaps.

P4 partial gate: restricted Human Soldier Fighter starter finalization and deterministic combat-to-reward-to-reload scenario pass. Full legal character builder and all class mechanics (especially Artificer) remain mandatory. No fresh-conversation live campaign test yet.

P2/P3 progress: configurable campaign creation, progression policies, deduplicated XP, pending level queues, layered map registry and fog projection, persistent NPC profiles/conflicts/rulings. Still needed: actual level-up finalization, Artificer active features, map renderer, map encounter spawning, independent campaign save provisioning, full companion rules and creative adjudication automation.

P3 progress: deterministic SVG map rendering, mapped example, enemy spawn validation and movement cell discovery. Still required: richer encounter object mechanics, automated vision, vertical maps and fresh-chat native HUD rendering test.

Tactical geometry implemented: pathfinding, terrain height, connector movement, automatic cover and vision on explicitly configured maps, optional high-ground rules. Remaining: drag UI, multi-layer floors, flight/jump/falling, dynamic objects, creature cover and lighting.

Interactive browser demo added with pointer input, confirmed engine path movement, NPC turns and local persistence. Need independent browser/touch QA, deployment/native chat bridge, full vertical mechanics and dynamic objects.

Door collision/visibility/interaction and DM-approved forced ledge fall resolution implemented. Still pending unlocking, destructibility, player-initiated shove and jumps, flying and stacked floors. Browser ghost drag preview implemented; independent browser QA remains pending.

Isometric 2.5D renderer and browser perspective toggle implemented, with fog and route rendering regression tests. Pending independent pointer/touch test and native chat save bridge; stacked surfaces remain unsupported.

Modular asset catalogue and revision-checked scene-editing transactions implemented. Need orbit view, editor gesture QA, authenticated multiplayer and stacked floors. Human multiplayer remains future scope.

Native WebGL tabletop and local editor added with reusable procedural geometry and orbit camera. Pending independent browser screenshot/gesture verification, pinch QA, resize handles, asset collision/visual alignment refinements, authenticated remote multiplayer and private save bridge.

Added DM footprint resize gesture and browser QA workflow. Verify actual touch hardware separately. Future group play requires actor ownership, per-player visibility, server-side role authorization, invitation/session transport and concurrent save handling; current engine still requires exactly one human PC.

Expanded Artificer optional pack and campaign draft integration committed. All six subclasses tracked, including published Reanimator. Remaining: class feature automation, companion entities, crafting/replication/attunement and full character finalization; review additional class-index options individually.
