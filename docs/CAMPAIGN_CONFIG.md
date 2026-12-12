# Campaign configuration and generation

Use engine.defaultConfig(), validateConfig(), and newCampaign(spec). Generate an original title, premise, connected map registry and explicit companion profiles for each campaign. The DM may author these from player preferences; do not start until the player approves the configuration and character. Each campaign gets its own private save and ID; never overwrite an old campaign. The initial actor statistics are placeholders, not legal character builds. Only finalize supported builds or clearly agree to manual adjudication.

Config options:
- progression: xp or milestone; xpDistribution: individual or equal-party (each living party member receives the specified amount, not a split pool).
- skillCheckXP: 0–1000; successful DM-designated meaningful checks with stable challenge IDs only, one award per challenge. Failed checks and repeated farming do not grant XP. XP thresholds and milestones queue pending levels; no automatic features or level-up choices.
- genre: balanced, dungeon-crawler, sandbox, political, mystery, survival. Difficulty: gentle, standard, hard, lethal. These guide encounter design, not secret dice or HP alteration.
- rulings: strict, flexible, rule-of-cool. Strict exceptions need player approval. A ruling records intent, rules reference, explanation, decision and any conditions. It does not grant arbitrary state changes: resolve supported actions afterward. If unsupported, explain and agree on adjudication rather than inventing an engine result.
- mapDetail: simple, detailed, illustrated; fogOfWar; enemyHP hidden/exact.
- companionAgency: independent/tactical-orders; conflict: low/organic/high. These are DM behavioral instructions, not forced conflict or automatic obedience.
- worldClock: in-game only. notes: freely configurable campaign preferences.

Use configure with explicit player approval outside combat. No retroactive XP conversion. In XP mode, reward with a unique awardId. In milestone mode, milestone queues advancement for explicitly named characters or all living party members. Changes are event logged.

Maps: layered cells for terrain, walls, difficult ground and features; discovered cells and hidden features are distinct. Map IDs, links, geometry and token positions persist. registerMap/linkMaps/enterMap/revealMap/revealFeature are validated. Local map transitions use explicit party placement and in-world minutes. World/region map layers are overview data only, not tactical movement; map rendering is separate. Do not imply real visual line-of-sight/fog automation: the DM adjudicates visibility and reveals cells. Never expose undiscovered map contents or NPC secrets. New-map encounter spawning and multi-floor pathfinding remain pending.

NPCs: store distinctive voice, worldview, motive, fear, boundary, flaw, values and goals. Changes require reason and preserve prior profile. Maintain directional relationships and knowledge. Conflict records can involve party members and non-party NPCs; preserve origin, parties and consequences. Do not manufacture conflict just to fill a scene. Let NPCs disagree, negotiate, refuse and change through earned events. Never decide the PC's inner state. These records inform GPT; they are not a fully autonomous narrative simulation.

Resolution: understand intent; offer an explicit ruling only where needed; use checks with stated stakes, alternatives, noncombat outcomes and meaningful consequences. Record adjudication before applying supported mechanical actions. Do not treat narrative suggestions as completed transactions.

Map rendering: engine.renderMap(engine.hud(state).map) returns SVG. Draws terrain and features from projected state with deterministic textures; simple mode removes textures. Illustrated currently uses detailed rendering; optional image artwork is not yet connected. Use spawnEncounter to place explicit validated enemy stat blocks on current map before combat. In combat, party movement reveals occupied cells; other reveals remain DM-adjudicated. Geometry defines combat independently of decorative markers: cover/furniture effects need explicit adjudication.

Optional heightRule raw (default), bg3 (+2/-2 ranged attacks at 10 ft height difference), cinematic (no automatic modifier). Old configs without this key remain valid. Add elevation [{x,y,z}], obstacles [{id,x,y,height,blocksMove,blocksSight,blocksEffect,hidden}], connectors [{from,to,kind}], and optional visionRadius in feet to opt into geometry. Positions inherit tile height. One surface per cell. Use planPath and moveTo; exploration uses exploreTo and explicit player approval. Vision is geometric, not illumination-aware; no creature cover or multi-floor overlaps yet.

The browser tactical demo uses the actual engine with optional high-ground rules and local persistence. It does not grant automatic cloud or native-chat interaction. Current sight uses sampled grid rays, not realistic lighting. Previously discovered areas dim when out of current geometric vision; enemies are shown only if visible and discovered (when fog enabled).

Doors are obstacle entries with kind:'door', open and locked booleans. Opening/closing updates movement, visibility and effect blocking together; an occupied doorway cannot close. Doors are currently opaque when closed. Other obstacle types support transparent barriers. ForcedDrop resolves an approved adjacent downward displacement; a fall is not silently inferred from normal movement.
