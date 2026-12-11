# Roadmap and acceptance gates

P0 (this revision): public engine, fictional demo, transaction log, CLI local save/load, DM protocol and initial assertions. No full campaign claim.

P1: complete character creation for SRD classes/species/backgrounds, derived modifiers, proficiency and equipment; validate builds; implement full action economy, attack sequences, reactions, opportunity attacks, death timing, resistances, saving throws, condition durations and concentration. Add regression tests and deterministic scenario fixtures.

P2: spell catalog and slots, class features, rests and recovery, inventory transactions, level-up, encounters, companion AI decision contract, world event scheduling and knowledge/relationship updates. No unsupported mechanics hidden behind generic mutation commands.

P3: private campaign save integration (versioned compare-and-swap, backup/recovery, conflict handling), fresh-chat resume test, native rich HUD rendered from state, map and character creation, optional scene art. Test public projection for spoilers and privacy.

P4: original playable adventure with town, dungeon, social encounter, combat, loot and level-up, save/reload mid-fight across fresh sessions, playtest. Measure mechanical discrepancies and fix before calling it production ready.

P1 progress: sourcebook registry and guarded source profile implemented; level-one character draft scores/HP/save proficiencies implemented for 12 core classes. Remaining: legal finalization, all traits/features/choices, gear, spell preparation, source-specific implementations and full action economy. Companion relationship history now supported by validated transaction.

P1 progress: basic opportunity-attack windows, reaction refresh, Dodge, Disengage and saving throws implemented with regression tests. Remaining: other reactions, class features, condition effects, attack sequences, forced movement, spell reactions and precise cover.
