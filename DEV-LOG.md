# DEV log — programmer horoscope

Competition: `u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7`
Deadline: 2 Des 2026 20:00 UTC (3 Des 03:00 WIB). Free entry, blind rounds.
Judge: pairwise, brief published in kit (z-ai/glm-5.3-flash via house judge).

## Rubrik DEV lokal (/25, dari judge brief, urutan bobot sama)

| Kriteria | Bobot | Isi |
|---|---|---|
| C1 Horoscope framing + programmer-centred | /5 | star sign / forecast framing, coding di pusat |
| C2 Laugh-out-loud | /7 | surprise, sharp turn, stinging truth — bukan labelled pun |
| C3 Freshness | /5 | hindari frasa horoskop usang + stock bug jokes (404, coffee, works on my machine, turn it off and on) |
| C4 Horoscope voice | /4 | second person, forecast hari-hari ke depan, satu baris, tanpa explainer |
| C5 Real dev life | /4 | standup, deploy, code review, on-call — terasa benar tanpa jargon dijelaskan |

Semua kandidat dicek: 1–159 karakter, tanpa banned stock, satu baris.

## Iterasi 1 — batch v1 (10 kandidat, hipotesis: campuran angle klasik)

| ID | Skor (C1+C2+C3+C4+C5) | Total |
|---|---|---|
| v1-A Mercury retrograde / Friday deploy | 5+5+3+4+4 | 21 |
| v1-B senior PR 'nit:' | 3+6+5+3+4 | 21 |
| v1-C pager silent / outage day off | 3+6+5+3+4 | 21 |
| v1-D understand own code 6 months ago | 4+5+3+4+4 | 20 |
| v1-E Jupiter / two-day task two weeks | 5+4+3+4+4 | 20 |
| v1-F Venus / meetings could've been email | 5+4+2+4+3 | 18 |
| v1-G Saturn / bug was a typo | 4+5+3+4+4 | 20 |
| v1-H staging passes / prod fails Monday | 3+5+3+3+4 | 18 |
| v1-I moon enters main branch / force-push | 5+5+4+4+4 | **22** |
| v1-J standup 'same ticket' / stars believe you | 4+5+4+4+4 | 21 |

Round-robin top 4 (I, A, B, C): I > A (A pakai "Mercury retrograde" yang usang, C3),
A > B/C (framing horoskop, C1), B > C tipis (sting 'nit:' lebih tajam).
**v1 best: v1-I, 22/25.**

Alasan tolak v1 lain: F/H klise (meetings-email, staging-prod) — C3 rendah;
B/C tanpa framing horoskop (C1 3) kalah lawan yang ber-framing walau lelucon tajam.

## Iterasi 2 — hipotesis BERBEDA: planet + dosa git + cosmic indifference

| ID | Skor | Total |
|---|---|---|
| v2-A Mercury / commit to main, no incident report | 5+5+4+4+4 | 22 |
| v2-B moon in deploy pipeline / 4:59 p.m. Friday | 5+6+4+4+4 | 23 |
| v2-C born under Git / merge conflict was yours | 4+5+4+3+4 | 20 |
| v2-D Saturn on-call / 3 a.m. false alarm | 5+4+4+4+4 | 21 |
| v2-E sign of the Broken Build / compiles first try, trust it less | 5+6+5+4+4 | **24** |
| v2-F Venus code review / stranger rewrites function | 4+5+4+3+4 | 20 |

**v2 best: v2-E, 24/25 — IMPROVEMENT (+2).** Mekanisme menang: zodiac sign
diganti benda dev ("Broken Build") + paradoks good-news-is-bad-news
(compile pertama kali justru bikin tidak percaya). C2 dan C3 penuh.

## Iterasi 3 — hipotesis BERBEDA: zodiac-sign-as-dev-archetype diperdalam

| ID | Skor | Total |
|---|---|---|
| v3-A Broken Build, versi ketat ("that is exactly why you will not trust it") | 5+6+5+4+4 | 24 |
| v3-B Born under the sign of the Flaky Test / pass 9x, fail the 10th in front of the team | 5+6+5+4+4 | 24 |
| v3-C stars say horoscope is the Merge Conflict | 5+5+5+3+3 | 21 |
| v3-D Jupiter sprint / two-point ticket eats quarter | 5+4+3+4+4 | 20 |
| v3-E sign of the 3 A.M. Page / nothing breaks, lie awake | 5+5+4+4+4 | 22 |
| v3-F Mercury in terminal / forbidden command, twice | 4+6+4+4+4 | 22 |

**v3 best: 24/25 — TIDAK MEMPERBAIKI (non-improvement ke-1).**
v3-A = v2-E dengan ritme lebih ketat (seri); v3-B menyamai lewat punch
"fail the tenth, in front of the whole team" (humiliation comedy).

## Iterasi 4 — hipotesis BERBEDA: gabung dua mekanisme 24-poin + angle baru

| ID | Skor | Total |
|---|---|---|
| v4-A sign of the Green Pipeline / tests pass, convinced tests broken | 5+6+5+4+4 | 24 |
| v4-B Born under Empty Inbox / code review zero comments, something wrong | 5+6+5+4+4 | 24 |
| v4-C stars align quiet Friday / still check dashboard 40x | 5+5+4+4+4 | 22 |
| v4-D sign of the Approved PR / merged in minutes, terrifies you | 5+6+5+4+4 | 24 |

**v4 best: 24/25 — TIDAK MEMPERBAIKI (non-improvement ke-2) → STOP.**
Aturan berhenti terpenuhi: 2 iterasi berturut-turut tanpa perbaikan.
Waktu tersisa saat stop: ~27 jam dari deadline (jauh di atas ambang 20%).

## Head-to-head finalis 24 poin (v2-E, v3-A, v3-B, v4-A, v4-B, v4-D)

- v3-A > v2-E: lelucon sama, v3-A lebih ketat ritmenya ("that is exactly why").
- v3-B > v3-A: punch "fail the tenth, in front of the whole team" — tawa lebih besar, visual, humiliation; paradoks v3-A lebih subtil.
- v3-B > v4-A: "convinced the tests are broken" sting bagus, tapi kegagalan publik v3-B lebih lucu (C2).
- v3-B > v4-B: "zero comments — something is very wrong" segar, tapi v3-B menang tipis lewat ending humiliation.
- v3-B > v4-D: "terrifies you more than any bug" bagus, v3-B menang di C2.

## Final (DEV 24/25, rank lokal #1 dari 26 kandidat)

> Born under the sign of the Flaky Test, you will pass CI nine times in a row — and fail the tenth, in front of the whole team.

125 karakter, 127 bytes. C1 5 (zodiac sign framing), C2 6 (paradoks + public
failure), C3 5 (tanpa stock material), C4 4 (second person, forecast),
C5 4 (flaky test / CI = real dev life, jargon sehari-hari tanpa dijelaskan).

## DEV v1 vs final

| | Skor DEV | Baris |
|---|---|---|
| v1 best (v1-I) | 22/25 | "The moon enters your main branch tonight: you will force-push, and the stars will pretend they saw nothing." |
| Final (v3-B) | 24/25 | "Born under the sign of the Flaky Test, you will pass CI nine times in a row — and fail the tenth, in front of the whole team." |

Label jelas: skor di atas adalah DEV lokal (rubrik buatan sendiri dari judge
brief), BUKAN skor judge / leaderboard. Leaderboard blind; tidak ada tuning
terhadap board.
