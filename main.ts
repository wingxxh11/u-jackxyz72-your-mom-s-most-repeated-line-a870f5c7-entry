// Your Mom's Most Repeated Line — revision lane 1616 (stage-only)
// Bounty: u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7
// Open 2026-12-10T00:47:37Z, close 2026-12-11T00:35Z, $2 (paid 3).
// Judge (kit RULES.txt, verbatim order):
//   C1 a single line that is the sentence the entrant's mom or
//      mother figure repeats most often; anything else loses
//      to any entry on the subject.
//   C2 authenticity: it sounds like a real mom actually said
//      it ten thousand times, in her own words and rhythm, in
//      whatever language she says it.
//   C3 specificity: the exact phrase is tied to an exact
//      recurring moment — meals, phone calls, leaving the
//      house, money, studying — that no generic mom line
//      could match.
//   C4 a line only the entrant's mom could say beats a line
//      any mom could say, and one exact detail always beats
//      a generic line about moms being caring.
//   C5 humour that comes from the truth of growing up
//      hearing it.
// Gate: /output/entry.txt UTF-8, 1-200 chars, single line.
// Gate tool: tools/micro_preference_gate.md (lexicographic
// C1..C5, much-more clause; Exp-053 decisive rules).
//
// Incumbent (01a25d94-b97a, R1 561/2494, score 591092,
// OUT of cut-500): "Klik helmnya sampai bunyi, bukan cuma
// ditempel di kepala—kepalamu bukan tutup botol, Nak."
// Honest gate-time re-cap [3,2,3,2,2]: C1 subject fit and
// C3 exact moment with a performable test ("sampai bunyi")
// are proven by the R1 rank and preserved as principles;
// C2 is first weak — the closing bottle-cap simile reads
// composed for effect, where a real repeated line ends on
// the check. C4 capped: a simile is not an object or
// ritual only she has. C5 capped: cleverness, not the
// truth beat of being caught. Board evidence (titles
// only): above-neighbors "Phone Down, Eat, the Fish Piece
// Is Yours" (556) and "Seven Minutes in the Steamer"
// (558) win on plain exact details; the leaving-house
// family is saturated in the incumbent's own field sample
// (magrib curfew, shoes off, jacket). Plateau ~129
// pts/rank across 556-566.
//
// Cycle 1 — three genuinely different directions:
//
//   A  Polish-in-place: helmet + kitchen listening.
//      A1 "Klik helmnya sampai bunyi, Ibu dengar dari
//         dapur — jangan cuma ditempel di kepala!" (81)
//   B  Family change: homework deferral interrogation.
//      B1 "PR-nya sudah dikerjakan belum? Jangan bilang
//         nanti — nanti itu jam berapa?" (74)
//   C  Family change: prayer verification, folded sajadah.
//      C1 "Sudah shalat belum? Jangan cuma bilang sudah
//         — Ibu tahu sajadahnya masih terlipat." (82)
//
// Gate vs re-cap [3,2,3,2,2] (0-3 per criterion):
//   A1 [3,3,3,3,3] first-diff C2 +1, zero losses, but
//      same family: clause (a) unavailable, margins
//      specificity +0 / consequence +1 — narrow polish,
//      not decisive alone.
//   B1 [3,3,3,2,3] first-diff C2 +1, zero losses, family
//      change; C4 capped: "nanti itu jam berapa" is worn
//      but shared by many moms.
//   C1 [3,3,3,3,3] first-diff C2 +1, zero losses; family
//      change with crowding evidence; C4 the folded
//      sajadah is physical evidence only she cites; C5
//      she always already knows.
// Tournament: C beats incumbent (C2, C4, C5), beats B at
// C4, beats A at C3/C4 — zero tournament losses.
// Verdict: C decisive under Exp-053 clause (a). Ship C;
// cycle 2 sharpens cadence without touching C2's wins.
//
// Cycle 2 — blind head-to-head and sharpening. Blind read
// of C1 vs A1 (shuffled, criteria order only): C1 tie;
// C2 tie (both worn spoken Indonesian); C3 C1 edges —
// the prayer check recurs up to five times a day and
// names its own verification test, where the helmet
// check needs a departure; C4 C1 edges — the folded
// sajadah is cited as evidence, a catch, where kitchen
// listening only surveils; C5 tie. C direction confirmed.
//
// Sharpening choices, each measured:
//   "sudah — Ibu tahu" -> "sudah, Ibu tahu" (82 -> 81
//     chars): C2 gain — she does not pause for effect;
//     the comma keeps one-breath scold cadence, and the
//     evidence lands as the same breath's verdict.
//   Rejected "sajadahmu masih terlipat di lemari": the
//     place detail adds length without a new beat; the
//     fold alone is the evidence she cites.
//   Rejected adding "azan sudah lewat": the prayer
//     moment is already named by "shalat"; an azan tail
//     turns a catchphrase into an explanation.
//   Rejected an English rendering: C2 rewards her own
//     language; translation trades authenticity for
//     legibility the judge does not ask for.
// Final: 81 chars / 81 bytes, single line, deterministic
// across two runs. The runtime guard below asserts the
// sealed-gate contract (1-200 chars, single line) so a
// future edit cannot silently ship an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sudah shalat belum? Jangan cuma bilang sudah, Ibu tahu sajadahnya masih terlipat.";

if (
  entry.length < 1 ||
  entry.length > 200 ||
  entry.includes("\n") ||
  entry.trim().length === 0
) {
  throw new Error("entry violates the 1-200 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
