# Game On Rwanda: project brief (v1)

Written 24 Nov 2026 from the two PDFs in this folder, before any reference sites were shared.
Update it when references come in.

- **Main source:** `Company Profile_ GameOnRwanda.pdf` (10 pages): who they are and what they stand for.
- **Later phases:** `optional_later phases/game-on-rwanda-blueprint.pdf` (technical blueprint v1.0): the management system. It is for later, and parts of it conflict with the profile (see below).
- **Domain:** `www.gameonrwanda.com` is printed on the profile, but it does not resolve (checked 24 Nov 2026). There is no live site to inherit.

---

## 1. Who Game On Rwanda is

Game On Rwanda is a sports management organisation. It organises competitions; it is not a team.
It uses corporate sport to improve employee wellness, raise mental health awareness and build
networks between companies in Rwanda.

| Thing | What it is |
|---|---|
| **Tagline** | *Loyal To The Soil* |
| **Flagship competition** | **Rwanda Corporate League (RCL)**: a corporate basketball league. Seasons 2024 and 2025 have been played. |
| **Flagship initiative** | **Sport Saves Lives**: the wellness and mental health cause that sits above the league. |
| **Community work** | Youth programme in Busanza (Rwanco village), 300+ kids, on drugs and mental health. #BackToSchool with Save the Children Rwanda: 141 kids back in school in 2026. |
| **Inclusion** | Wheelchair basketball half-time showcase at RCL games. Amputee football is planned. |
| **Ambassador** | A Rwanda national basketball team captain (the name is cut off in the image on page 2; confirm it). |
| **Recognition** | Awards ceremony run with sport partners (IGIHE appears on the photos). Season stat leaders and Player of the Game graphics. |
| **Reach** | 7,300 people on social media. |

**Mission:** use sport to promote employee wellness, support mental health awareness and strengthen
collaboration between companies, for healthier corporate communities and a more productive workforce.

**Vision:** become Rwanda's leading sports management and corporate wellness platform, and drive
social impact across Africa.

**Expansion plan**
1. Regional: take the RCL model to East Africa, starting with Kenya; cross-border corporate tournaments.
2. More sports: disciplines that include people with disabilities (wheelchair basketball, amputee football).
3. Community: schools and youth academies; CSR programmes that pair corporate players with
   underprivileged communities through mentorship and clinics.

## 2. League record (from the profile)

| Season | 1st | 2nd | 3rd | 4th | Final |
|---|---|---|---|---|---|
| 2024 | Bank of Kigali | Equity Bank | Immigration (DGIE) | — | BK beat Equity |
| 2025 | Bank of Kigali | REG | Immigration (DGIE) | Equity Bank | BK beat REG |

The other named teams are **RwandAir** (made a statement at the 2024 inauguration) and **IHS Rwanda**
(gives jobs to young athletes). The blueprint also names MTN, RSSB, airport workers and government
ministries as likely teams.

**2025 stat leaders (from the profile graphics)**

| Category | 1 | 2 | 3 |
|---|---|---|---|
| Points | Isezerano Enock (REG), 148 | Shyaka Olivier (BK), 107 | Icyishatse Herve (BK), 93 |
| Assists | Jonathan Inkindi (DGIE), 21 | Bayisenge Jean de Dieu (IHS), 16 | Niyungeko Jean de Dieu (Equity), 15 |

They already keep box-score stats (PTS, REB, AST) and post a Player of the Game for each match. A
FIBA/NBA-style site needs exactly this data.

## 3. Identity

- **Logo:** a black rounded badge with white condensed, stencil-cut capitals: `GAME ON` above,
  `RWANDA` below, and a court half-way line with arrows at both ends between them. The **O in ON is
  a power button**. That one detail is the most ownable mark they have.
- **Colours from the profile:**
  - Ochre/bronze `#B7761B`: the one accent, used on every page.
  - Near-black `#202020`: the logo badge.
  - White grounds.
- **Match-day graphics** (social posts) use deep navy and gold with condensed display type.
- **Photography:** real RCL games, teams lined up on court, trophy lifts, youth events, pull-up
  banners and black Game On tees. Plenty of real material; no stock needed for the league.
- **Fit with house rules:** a single accent on a bright ground, with no flag colours and none of the
  usual AI colours. The ochre already meets those rules.

## 4. Where the blueprint conflicts with the profile

| # | Blueprint says | Profile shows | Resolution to confirm |
|---|---|---|---|
| 1 | Built around **football**: GF/GA/GD, draws, goal scorers. | RCL is **basketball**. | Standings use W/L, win %, PF/PA, games behind; no draws. Results show quarter scores and box scores (PTS/REB/AST…). Keep `sport_type` so football and volleyball can be added later. |
| 2 | Palette: navy `#0a1628`, grass green `#00d68f`, sky blue, fire red. | Ochre + black + white. | Use the brand palette. The blueprint palette reads like a betting app. |
| 3 | "Cooperative League". | "Rwanda **Corporate** League". | Use RCL / Rwanda Corporate League. |
| 4 | Supabase backend. | — | Decide when we reach the system phases. Nothing in phase 1 depends on it. |
| 5 | The profile's "Strategic Partners" page lists BK, Equity, REG, RwandAir, DGIE and IHS. | These are the **competing teams**. | On the site they are **Teams**. Sponsors need their own list. |

## 5. What the website is (my reading of "like FIBA / NBA")

The site has two layers:

- **Game On Rwanda:** the organisation, its cause and its impact.
- **RCL:** the league hub that fans and companies come back to every match day.

FIBA and NBA sites run on the same loop: a scores strip at the top, then schedule, standings,
stat leaders, team pages, player pages, news and media. Phase 1 builds all of it on static data
shaped like the future database, so the system can replace the data later without a redesign.

**Proposed sitemap (draft, to be refined after the references)**

| Page | Contents |
|---|---|
| Home | Next or live game, latest result, score strip, standings snapshot, stat leaders, news, gallery, Sport Saves Lives band, partners, "enter your company" call to action |
| RCL / Games | Schedule and results by season and round. Each game has a page with quarter scores and a box score. |
| RCL / Standings | Season selector, W/L table, playoff picture |
| RCL / Stats | Leaders in PTS, REB, AST and more, per season |
| RCL / Teams | One card per institution; each team page has roster, results, stats and honours |
| RCL / Players | Directory and player pages (photo, team, position, season stats, verified badge) |
| RCL / History | Champions and podiums for 2024 and 2025, finals, past stat leaders |
| Sport Saves Lives | The cause: wellness, mental health, inclusion (wheelchair basketball) |
| Community & Impact | Youth programme, #BackToSchool, numbers |
| News & Media | Articles, galleries, video |
| About | Mission, vision, ambassador, expansion plan |
| Partners | Sponsors and collaborators (Save the Children Rwanda, IGIHE, …) |
| Contact / Register a team | Enquiry form for companies that want to enter the league |

**Later phases (from the blueprint, kept for reference):**
- Team Admin portal: players, documents, fixtures, media.
- Super Admin command centre: verification queue, fixtures, results, CMS, audit log.
- Player lock after approval.
- Live scores, notifications, ticketing, mobile app.

## 6. Open questions for the client

1. Is RCL basketball only, or will football and volleyball run under the same brand? Page 1 shows all three.
2. Which companies are sponsors, as opposed to teams?
3. Is there a 2026 season, and is there game-by-game data, or only finals and leaders?
4. Do we get the logo as a vector file, plus the original photos (and permission to use them)?
5. Do they own `gameonrwanda.com`? It does not resolve today.
6. What is the ambassador's full name, and may we use the photo?
