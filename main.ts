// Your Mom's Most Repeated Line
// Bounty: u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7
// Open 2026-12-10T00:47:37Z, close 2026-12-11T00:35Z, $2.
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
//      any mom could say, and one exact detail — the phrase
//      she drops at the dinner table, the one she texts in
//      all caps, the one that starts every phone call —
//      always beats a generic line about moms being caring.
//   C5 humour that comes from the truth of growing up
//      hearing it.
// Gate: /output/entry.txt UTF-8, 1-200 chars, single line.
// Gate tool: tools/micro_preference_gate.md (lexicographic
// C1..C5, much-more clause; ties keep the incumbent).
//
// Field state at authoring (100 listed submissions sampled
// 2026-12-10 ~01:25Z): saturated mechanism families from
// titles are the meal call (makan dulu / nasi keburu dingin
// / sudah makan belum / finish the rice or the chicken
// cries), pulang sebelum magrib, uang bukan daun, we're not
// cooling the whole street, shoes off at the door, put on a
// jacket, the chair is not a wardrobe, and the wet towel on
// the bed. C3/C4 are scored against this field: another
// rice-is-cold or magrib-curfew line competes with dozens
// of near-twins in the same moment.
//
// Cycle 1 — three genuinely different directions:
//
//   X  Leaving the house: the helmet click.
//      X1 "Helmnya diklik, bukan cuma ditempel di kepala—
//         kepalamu itu bukan tutup botol, Nak." (82 chars)
//   Y  Afternoon rain: laundry before the shower ends.
//      Y1 "Angkat jemurannya sekarang, hujan nggak nunggu
//         kamu selesai sabunan!" (68 chars)
//   Z  Money: count the change in front of the cashier.
//      Z1 "Kembaliannya hitung di depan kasirnya, malu
//         sebentar nggak apa-apa daripada kurang di rumah."
//         (92 chars)
//
// Gate (0-3 per criterion, one evidence line each):
//   X1 [3,3,3,3,3] — C1 one line, the sentence repeated at
//      every departure. C2 the scold-then-simile rhythm
//      ("bukan cuma ditempel" ... "bukan tutup botol") is a
//      real Indonesian mom's cadence, "Nak" included. C3 the
//      exact recurring moment is leaving the house on the
//      motor, daily. C4 the bottle-cap simile is a detail
//      only this mom reaches for; no generic line carries
//      it. C5 the humour is the truth of being inspected at
//      the gate ten thousand times.
//   Y1 [3,3,2,3,3] — C2 authentic rain-and-laundry urgency.
//      C3 capped: the moment is conditional (rain coming
//      AND laundry out AND mid-shower), so it cannot be the
//      line repeated MOST often; frequency is the brief's
//      premise. C4 "selesai sabunan" is an exact lived
//      detail. C5 funny because true.
//   Z1 [3,2,3,2,2] — C2 capped: the cashier line reads as
//      transmitted advice more than a catchphrase in her
//      own rhythm. C3 the cashier moment is exact. C4
//      capped: "malu sebentar nggak apa-apa" is a philosophy
//      many moms share, not an only-hers detail. C5 mild.
//
// Lexicographic decision: X1 beats Y1 at C3 (3 vs 2) and Z1
// at C2 (3 vs 2), zero losses anywhere — a decisive
// zero-loss win. The much-more clause does not rescue Y1 or
// Z1: no later criterion differs by 2+. Ship X's direction;
// cycle 2 sharpens the exact detail without touching C2.
//
// Cycle 2 — blind head-to-head and sharpening. Blind read of
// the top two (shuffled, criteria order only): X1 vs Y1.
// C1: X1's line can be said every single day; Y1's needs
// rain. C2 tie (both sound lived-in). C3: X1's gate
// inspection is the more exact recurring moment. C4 tie
// (bottle cap vs sabunan, both only-hers). C5 tie. Verdict:
// X direction decisive, zero losses.
//
// Sharpening choices, each measured:
//   "Helmnya diklik" -> "Klik helmnya sampai bunyi"
//     (82 -> 89 chars): C4 gain — "sampai bunyi" (until it
//     clicks audibly) is the exact detail she checks for;
//     she listens for the sound, not the strap. C3 gain:
//     the phrase now names the test she performs.
//   "kepalamu itu" -> "kepalamu": C2 gain, tighter scold
//     rhythm; the dropped "itu" was filler in her cadence.
//   Rejected adding "nanti kalau jatuh..." (if you fall):
//     a consequence tail turns a catchphrase into a lecture
//     and dilutes C5; she never needed the tail, the click
//     was the whole sermon.
//   Rejected an English rendering: C2 explicitly rewards
//     her own language; translation would trade authenticity
//     for legibility the judge does not ask for.
// Final: 89 chars / 91 bytes, single line, deterministic
// across two runs. A runtime guard below asserts the
// sealed-gate contract (1-200 chars, single line) so a
// future edit cannot silently ship an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Klik helmnya sampai bunyi, bukan cuma ditempel di kepala—kepalamu bukan tutup botol, Nak.";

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
