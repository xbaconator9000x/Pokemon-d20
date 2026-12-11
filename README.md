# DungeonMaster GPT

A persistent, solo tabletop campaign engine using the revised 2024 D&D rules (SRD 5.2.1). Formerly the spare Pokemon-d20 repository. This is a first playable mechanical prototype, not a complete 5.5e implementation.

## Quick start
Requires Node.js 20+; no dependencies.

    npm test
    node cli.mjs new ./private-save.json
    node cli.mjs hud ./private-save.json
    node cli.mjs apply ./private-save.json '{"id":"start-1","expectedRevision":0,"type":"start","participants":["pc","mira","aldric","nyssa","raider"]}'

Use a ChatGPT Project with docs/DM_PROTOCOL.md. Load the engine and the latest private save, resolve actions through code, save and verify the new revision before showing the HUD. The repository is public: never commit actual private campaign saves, prompts, or personal data. The CLI writes local saves atomically; cross-chat private save transport still requires an explicit upload or a tested private connector workflow.

## Implemented
Revision-checked transactional state, event journal, initiative, grid movement with difficult terrain, basic attacks and criticals, HP and death saves, action/bonus tracking, basic checks, potions, rests (eligibility adjudicated), calendar, quests, rewards, knowledge, companion profiles and HUD projection.

## Not yet implemented
Full 2024 character builder, spells and concentration checks, reactions/opportunity attacks, full conditions and class abilities, enemy/companion decision automation, level-up, private cloud persistence, native ChatGPT automatic engine execution, map editor and full adventure. Unimplemented mechanics must be explicitly adjudicated or refused, never silently approximated. See docs/DM_PROTOCOL.md and docs/ROADMAP.md.

## Rules attribution
Based on System Reference Document 5.2.1 (SRD 5.2.1), Wizards of the Coast LLC, https://www.dndbeyond.com/srd, licensed CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). This project adapts a subset of the mechanics and is not affiliated with Wizards of the Coast.
