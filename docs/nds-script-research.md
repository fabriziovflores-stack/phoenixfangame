# NDS bytecode research — ACTA Engine

## Evidence and scope

- Original supplied script-0.bin: 104598 bytes, SHA-256 d5738bcaf798a1e5f7a00be9d19510753f8832589760c9eda09a25c83e67161c. Previous inspection is recorded in docs/ritmo-nds.md. It reports 15 occurrences of person(2,7,8), wait(70), hidetextbox(0); example section 17 offsets 0x6352, 0x635a, 0x635e; speed(3) at 0x636e. The script itself and ROM are not currently accessible. No new ARM9 disassembly or execution of the commercial ROM was performed.
- Cross-checked command names, argument counts, and packed character fields in https://github.com/Missingmew/phoenixtools/blob/master/scripting/commands.c (Git blob 14d0e5a16b3ed4d740f63012a890910631395855). Animation meanings checked in https://github.com/Missingmew/phoenixtools/blob/master/scripting/support/animations-pw1.txt (blob 006da2b82ea2f775dace77ad7c34ececcd5730a2). These are community reverse-engineering references, not Capcom source or proof of ARM9 handler timing.

| Word | Args (LE16) | Meaning |
|---|---|---|
| 000B | 1 | speed: frames per character |
| 000C | 1 | wait: frame count |
| 001C | 1 | hidetextbox: 0 show, 1 hide |
| 001E | 3 | person: packed identity/placement/flip, animation ID, idle ID |

Only this subset is supported. Unsupported opcodes fail explicitly; no guessing instruction lengths, control flow or text codes. The four instructions are not a full interpreter of mes_all.bin. The fixture concatenates individually documented commands and is not a contiguous ROM byte dump.

## Implementation

js/acta/nds-script.js decodes LE16 words, executes supported commands in order, waits on the existing logical clock, records speed, decodes packed actor fields, and cancels the owned timer on reset. Existing Justo slam paths call the opcode-driven wait gate for the unmodified 70-frame wait; composite waits (extra narrative delay, asset loading, camera) retain the existing logic. Dialogue and animations still use ACTA assets and renderer. The gate's textbox opcode releases the existing clip-readiness guard, not a direct ARM9-equivalent renderer. No new behavior inferred for gavel, fades, court record, or cross-examination. The earlier Scene Director remains an ACTA authoring facility, not a commercial engine clone.

## Verification

```sh
node tests/nds-script.test.cjs
node tests/ritmo-nds.test.js
node tests/ritmo-direccion.test.js
node tools/verify-pwaa-script.cjs /path/to/script-0.bin
```

The first suite tests synthetic LE16 commands with the real ACTA frame clock; the next two test existing dialogue code with simulated DOM/time. The last command requires the exact original BIN and rejects a hash mismatch. The original ROM/BIN was not available for that last verification. Browser and emulator validation remain open.

## Rule for future work

For every proposed commercial behavior, record file/version/hash, offsets or function addresses, observed values, and confidence (binary observed, community reference, or ACTA-specific). Do not label a guessed behavior NDS-exact. Do not publish ROMs or commercial assets. Reproduce only observed behavior in independent code.
