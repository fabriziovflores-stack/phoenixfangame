# ACTA interpreter — unified execution (2026-12-15)

## Evidence and coverage

The recovered original script-0.bin was verified locally again: 104598 bytes, SHA256 d5738bcaf798a1e5f7a00be9d19510753f8832589760c9eda09a25c83e67161c. The existing format parser reports 114 sections, 7195 command occurrences and 36633 glyph tokens. The source of command widths is PhoenixTools (see nds-script-research.md); GBA corroboration is recorded in nds-control-flow.md.

The shared effect/linear runtime recognizes 24 opcodes (5929 occurrences including 1167 waits); the section flow handles 12 additional control opcodes (1096 occurrences). Together: 36/55 observed types, 7025/7195 occurrences (97.64%). This is dispatch/adapter coverage, NOT a measure of behavioral equivalence, physical timing, or complete gameplay. Unknown instructions do not silently become no-ops.

The 19 remaining observed types are 07,16,21,24,28,2B,2E,30,31,43,44,46,48,4A,65,69,6B,6F,74 (170 occurrences). Their exact effects or integration require further investigation. In particular, original glyph encoding, 255/0 speed semantics, flags, evidence adjudication, and ARM9 timing are not established by this work.

## Code

nds-script.js now exposes dispatch(row,handlers,registers) for both the existing linear interpreter and createSectionRunner(clock,parsed,flowApi,host,done,opts). The runner uses the existing section model, logical clock, one-shot input tickets, an explicit glyph speed policy, owned timer scope, error/cancellation, and an instruction burst limit. Unknown effects require an explicit adapter; no implicit raw-ID-to-ACTA mappings. It is experimental: the full original game is not running in the browser.

Live engine: the ACTA-authored gavel now executes its three sounds and four waits through the unified opcode runtime under the Scene Director. It retains the existing ACTA ticks 14,32,50,78; these are NOT claimed to be the commercial gavel timings. New optional authored command:

```js
{cmd:"ndsEffects",steps:[
  {op:"sound",name:"knock"},
  {op:"waitFrames",frames:18},
  {op:"shake",strength:1,frames:30}
]}
```

The authoring adapter permits sound, waitFrames, shake and textbox (visible:boolean), validates them before starting, and assigns local sound IDs per program. It does not use commercial audio IDs. Existing dialogue, save format, HUD, cases, sprites and narrative remain unchanged. The old high-level director is retained as the compatibility/authoring layer, not as an assertion about ARM9 architecture. The section runner is tested independently; existing cases have not been compiled to it.

## Verification and self-review

- Recounted original opcode coverage using the local recovered binary; no commercial content committed.
- tests/nds-unified.test.cjs exercises exact clock waits and glyph timing under an explicit synthetic policy, pause, choice tickets, cancellation, missing handlers, unknown speed and burst bounds.
- Re-executed the six regression suites for clock, rhythm, director and gavel with the fetched JS code in an isolated runtime; all passed. The current gavel integration regression confirms strikes at 14/32/50, closure at 78, cancellation and no leftover timers.
- Earlier Chromium CI run 49562197036 completed successfully on the initial unified-runtime revision. A new browser regression tests real DOM gavel visibility and opcode trace with manual ticks; its final run is separate, not a physical audio measurement.
- Self-review hardened cancellation inside a trace callback and terminal handling at the instruction budget boundary. The previous scene director and section stepper still coexist; shared dispatch removes duplicate effect decoding but not all legacy narrative control. Avoid automatic migration of authored cases until the host adapters and end-to-end tests are sufficient.

Commands: node tests/nds-unified.test.cjs [path/to/script-0.bin], node tests/scene-director-engine.test.cjs. The original BIN is optional and not included in CI.
