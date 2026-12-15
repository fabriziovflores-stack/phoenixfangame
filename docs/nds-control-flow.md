# NDS control-flow research — 15 December 2026

## Source and independently checked structure

Original script-0.bin (104598 bytes), SHA-256 d5738bcaf798a1e5f7a00be9d19510753f8832589760c9eda09a25c83e67161c. Parsed with nds-script-format.js, blob 2ec6c1576bd66c1935498a476a001ffb0822b9a0. No commercial text or binary committed.

- 114 sections, 2 packed far-target entries. 9 choice menus (5 binary, 4 ternary), 22 option destinations.
- 14 page-jump commands (000A), 22 section-jump commands (002C), 3 far-jumps (0036), 20 pressure targets (000F). 81 explicit graph edges in total. All point to valid instruction boundaries.
- 24 halt commands (0015), of which 20 conclude testimony statements. Three contiguous groups: sections 38–47, 63–68, 80–83 (zero-based section indices).
- All 20 pressure targets lead to a dedicated reaction section. The target sections contain 16 explicit jumps to the next statement, 3 to the same statement, and one far jump. The latter (section 83 pressure -> 88 -> 84+2 bytes) reaches a handler which jumps to 80.
- 0029 operand 1 occurs 3 times; operand 2 occurs 22 times. These correspond structurally to questioning setup and return paths. The raw second operand of 000F is retained, not guessed.

## Corroborating references, not an ARM9 disassembly

PhoenixTools scripting/commands.c blob 14d0e5a16b3ed4d740f63012a890910631395855 and scripting/script-dis.c blob 76d4cf8f924c461a1a719a15e70d5a6bed1d40f1:
https://github.com/Missingmew/phoenixtools/tree/master/scripting

The independently reconstructed GBA implementation corroborates selection of a next section, commitment at section-end, stored Hold It destination and flag, and questioning navigation:
- https://github.com/atasro2/pwaa1/blob/master/src/script_commands.c (blob 253b9df2b19be06cab99e2150514dad89c7aa04b): 08/09, 0B, 0D, 0F, 15.
- https://github.com/atasro2/pwaa1/blob/master/src/script_commands2.c (blob 01a6c4cb9406d030d2c3fe16f82ae6e621352593): 29, 2C.
- https://github.com/atasro2/pwaa1/blob/master/src/court.c (blob 710e9efa7dcc36fb7f7d34a3214b12d68e14aec5): questioning input and pressure.

GBA Command0B maps 255 to speed 3. This is a strong lead for the 287 occurrences of speed(255) in the DS script, but not proof of the NDS ARM9 handler; no live text-speed change made here.

## Implementation

nds-flow.js provides a read-only control graph and an experimental single-step control VM. It distinguishes running, choice, page, wait, halt, completed/error/cancelled states; holds pending destinations until section end; supports explicit press targets, far targets and forward/backward testimony navigation. It uses one-shot input tickets and rejects malformed destinations and unhandled effects. Glyph and non-control effects require explicit host adapters. Wait completion is driven by a host-supplied frame count; this stepper is not an emulator and does not itself schedule a real-time clock.

The live ACTA engine uses shared one-shot choice routing, testimony navigation, and guarded pressure callbacks. The existing UI, save indexes, authored branching, penalty rules, hints and hidden statements are preserved. Existing pressure returns default to the same statement; an author may use pressReturn:"next" or pressReturn:{statement:"id"} to explicitly set a different visible destination. Newly revealed statements retain priority. Invalid author targets log an error and keep the existing statement. Current cases are unmodified. ACTA wrap/hint policy is not claimed identical to commercial NDS. Evidence adjudication and the full binary stepper are not wired into live ACTA gameplay.

## Validation and review

- Exact original BIN re-parsed with the published module (local Git blob verified), Node 22.16.0. Graph: 81 edges. Control-only execution: 22 choice paths, 20 pressure paths, 14 page-jumps, 22 section jumps, 3 far jumps. 40 forward/back checks on the 20 original testimony statements. Non-control effects/glyph rendering and actual player timing were stubbed in this analysis harness.
- Synthetic fixtures exercise invalid option, retry, stale ticket, invalid input, wait, far target, press, cancellation, missing effect and snapshot isolation.
- Extracted actual engine handlers tested with simulated UI: duplicate choices, retry, stale choice, movement, original pressure behavior, explicit return, hidden statement insertion, stale pressure completion.
- During review corrected a synthetic far jump fixture (raw far-table index, not a section number + 128). Restored original continuation-context behavior after contradiction to avoid a potential regression in nested dialogue commands.
- Run node tests/nds-flow.test.cjs, node tests/nds-flow-engine.test.cjs, and locally node tests/nds-flow.test.cjs /path/to/script-0.bin. CI includes both synthetic suites. Full browser/emulator equivalence and ARM9 handler timing are unverified. No ROM or game code from Capcom was imported.

Next: evidence presentation/contradiction routing needs ARM9 and runtime trace; no evidence-matching table can be inferred solely from these message instructions.
