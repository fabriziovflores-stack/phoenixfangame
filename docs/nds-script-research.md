# NDS bytecode research — ACTA Engine

## Evidence and scope

- Original supplied script-0.bin: 104598 bytes, SHA-256 d5738bcaf798a1e5f7a00be9d19510753f8832589760c9eda09a25c83e67161c. Previous inspection is recorded in docs/ritmo-nds.md. It reports 15 occurrences of person(2,7,8), wait(70), hidetextbox(0); example section 17 offsets 0x6352, 0x635a, 0x635e; speed(3) at 0x636e. The original script was recovered from the user's library and its complete bytes were analyzed on 2026-12-15. The SHA-256 and all four listed offsets match. The full ROM remains unavailable; no new ARM9 disassembly or execution of the commercial ROM was performed.
- Cross-checked command names, argument counts, and packed character fields in https://github.com/Missingmew/phoenixtools/blob/master/scripting/commands.c (Git blob 14d0e5a16b3ed4d740f63012a890910631395855). Animation meanings checked in https://github.com/Missingmew/phoenixtools/blob/master/scripting/support/animations-pw1.txt (blob 006da2b82ea2f775dace77ad7c34ececcd5730a2). These are community reverse-engineering references, not Capcom source or proof of ARM9 handler timing.

| Word | Args (LE16) | Meaning |
|---|---|---|
| 000B | 1 | speed: frames per character |
| 000C | 1 | wait: frame count |
| 001C | 1 | hidetextbox: 0 show, 1 hide |
| 001E | 3 | person: packed identity/placement/flip, animation ID, idle ID |

The runtime additionally accepts music (0005, 2 operands), sound (0006, 2), name (000E, 1), swoosh (001A, 4), and bg (001B, 1). The name and background operands are unpacked, and audio/camera operands are delivered raw to explicit host adapters. These adapters are not all connected to live gameplay. Unsupported execution fails explicitly; the nine instructions are not a full interpreter of mes_all.bin.

## Implementation

js/acta/nds-script.js decodes LE16 words, executes supported commands in order, waits on the existing logical clock, records speed, decodes packed actor fields, and cancels the owned timer on reset. Existing Justo slam paths call the opcode-driven wait gate for the unmodified 70-frame wait; composite waits (extra narrative delay, asset loading, camera) retain the existing logic. Dialogue and animations still use ACTA assets and renderer. The gate's textbox opcode releases the existing clip-readiness guard, not a direct ARM9-equivalent renderer. The live camera uses the profile's 30-frame duration, now supported by all 50 observed camera commands followed immediately by wait(30). Interpolation, shake, and audio latency have not been matched to ARM9. No new behavior inferred for gavel, fades, court record, or cross-examination. The earlier Scene Director remains an ACTA authoring facility, not a commercial engine clone.

## Verification

```sh
node tests/nds-script.test.cjs
node tests/ritmo-nds.test.js
node tests/ritmo-direccion.test.js
node tests/nds-script-format.test.cjs /path/to/script-0.bin
node tools/verify-pwaa-script.cjs /path/to/script-0.bin
```

The first suite tests synthetic LE16 commands with the real ACTA frame clock; the next two test existing dialogue code with simulated DOM/time. The format suite has synthetic and optional original-file tests; both passed. The original file passed the complete scan in Node 22.16.0 using a local copy of nds-script-format.js with identical Git blob hash 2ec6b1576bd66c1935498a476a001ffb0822b9a0. The nine-command runtime passed 15 assertions and the dialogue and camera regressions passed using isolated JS/DOM simulations. Browser and emulator validation remain open.

## Rule for future work

For every proposed commercial behavior, record file/version/hash, offsets or function addresses, observed values, and confidence (binary observed, community reference, or ACTA-specific). Do not label a guessed behavior NDS-exact. Do not publish ROMs or commercial assets. Reproduce only observed behavior in independent code.

## Full original-file scan (2026-12-15)

The header count is 116 table entries, not 116 sections: 114 section offsets plus two packed far-jump records. The distinction is corroborated by the far-jump references to entries 114 and 115. The targets are section 84 + 2 bytes (0xF1BA) and section 112 + 2 bytes (0x18788); both resolve to parsed instruction boundaries. Each of the 114 sections begins with 0000 and ends with 000D. The scanner using the PhoenixTools NDS operand-width reference consumes every byte of every section without overrun: 7,195 command occurrences, 55 distinct opcodes, 36,633 glyph tokens. These counts are structural, not a trace of one playthrough.

- All 50 occurrences of 001A are immediately followed by 000C,30.
- All 15 contiguous person(2,7,8),wait(70),hidetextbox(0) patterns are at parsed instruction boundaries. Section 17 then has name(0x0200), person(2,9,8), speed(3) before its first glyph.
- speed(255) occurs 287 times out of 675 speed commands. Its ARM9 semantics are not established here: do not treat it as a 255-frame character delay or assume instantaneous output.
- shake has 189 occurrences with raw pairs (30,0):117, (30,1):65, (30,2):7. The physical amplitude and cadence cannot be inferred just from the arguments.
- The scanner validates ordinary section targets and far-jump targets. This is not a complete executable script VM: it does not resolve all unknown commands, flags, input, or commercial rendering.

The original commercial binary and text are not committed. Only independent tools, synthetic fixtures, aggregate measurements and the source SHA are published.
