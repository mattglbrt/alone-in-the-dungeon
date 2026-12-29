# Session Log — Alone in the Dungeon

Append-only. **Newest entry first.**

---

## 2026-12-29 (later) — Loose ends cleared; site ready for content

Commits: `c521b5e`, `3c698b3`, pushed.

### What happened
- **Hobby copy reworded** to fit the TTRPG-only scope (Matt: "yes"): "Minis, terrain, and props built for solo and tabletop RPG campaigns." Changed in `TYPE_DESCRIPTIONS`, `pages/hobby/index.astro` (meta and intro) and `llms.txt`.
- **Substack:** Matt said "substack is set up now", so dashboard task "Set up Substack" was marked done.
- **Inheritance:** Matt said "inheritance is gone i have a new idea for that story". The stale dashboard task ("AITD: site post organization… Inheritance campaign") was removed, and STATUS notes the new idea. The `/series/inheritance/` redirects stay.
- **Live check** with curl: home, a session post and `/hobby/` return 200. The Substack subscribe link is present, Reviews and Guides are absent from the nav, the new Hobby copy is live, and aloneinthedungeon.substack.com returns 200.

### Still open
- The planner's Thu quick 6 (Hommlet sections and board photo) is stale because Hommlet is on hold. The orchestrator should drop it.
- Everything else is content: the arcs, the first videos, the stories.

---

## 2026-12-29 — Jan 1 readiness: Substack button, video schema, nav cleanup; hobby split decided

Commit `11d5ef7`, pushed (deploys).

### What happened
- **Handoff from the orchestrator (12-29)**, "Content posting starts jan 1". Each item addressed:
  - *The Hommlet missing list:* delivered ("Adapting the module", board photo, "Getting to Hommlet"). Matt then put Hommlet on hold: "forget anout hommlet for now im thinking through the content arcs again".
  - *Substack URL:* Matt gave it, https://aloneinthedungeon.substack.com. The Hobbinomicon's is https://hobbinomicon.substack.com, which belongs to that project, so it wasn't used here.
  - *Video post types:* tested by building three temporary stub posts (hobby, guides, KDM live-play, all `format: video`), then deleted. All three render with the facade embed and the Video badge, appear in their listings, on the homepage and in RSS, and generate `/systems/kingdom-death-monster/`. Found: an unquoted `system: Kingdom Death: Monster` is invalid YAML and fails the build; it must be quoted.
- **New `src/components/Subscribe.astro`**: a plain link to `/subscribe` at the end of every post (in `PostLayout.astro`), plus a "Newsletter" link in the footer. Not Substack's iframe embed, to protect PageSpeed. Claude wrote the box copy, so Matt can change it.
- **VideoObject structured data** now adds `name`, `thumbnailUrl`, `uploadDate` and `embedUrl`, the fields Google requires.
- **The nav hides Reviews, Guides and Hobby when they have no published posts**, worked out at build time. Reviews and Guides are hidden for now.
- **"Appendix N indexes" removed** from the Guides intro, the About page, `TYPE_DESCRIPTIONS` and `llms.txt`, replaced with "How-tos, reading lists, and reference guides". "Vlogs" kept in the homepage and About copy because videos start the week of 4 Jan.

### Decisions
- **Hobby split (Matt):** "hobbinomicon is going to be the faily hobby vlog". AitD's Hobby section is "related to solo rpg or ttrpg specifically". Hobby videos don't cross-post here unless they're TTRPG-related.
- **Content arcs being rethought**, and Hommlet is on hold as a draft.

### Still open
- Rewording the Hobby section description to fit the new scope: proposed, but Matt hasn't answered.
- The content arcs (Matt).

---

## 2026-12-16 (later) — Hommlet: "Why Original D&D" written and edited

### What happened
- Matt wrote the **"Why Original D&D"** section of `posts/journey-to-hommlet/index.mdx` as a first draft ("i jus vomitted words out"), then asked for substantial editing into "a coherent and tight post".
- Claude restructured it, kept Matt's voice and cut it by about 30%. The new order is: the forever campaign and the Dec 31 ruleset deadline / **How I got here** (Warhammer burnout, DIY, the 3.0 and Basic Fantasy years, Mordheim, YouTube) / **Why not modern D&D** (bullets for 5.5, 4e, 3.x and 2e) / **Why the little brown books** (the three LBBs plus Greyhawk and Eldritch Wizardry).
- Cut: "dick stomping", "total degenerate", "Ok what was I talking about." Kept one "our own shit". Names and spelling fixed (Mörk Borg, Dragonbane, Crown & Skull, General's Handbook, WotC).
- Claude's interpretations, flagged to Matt: the teen-years Chainmail is WotC's 2001 miniatures game, while "give Chainmail a real shot" means the 1971 rules; "Druid handbook" means the 2e *Complete Druid's Handbook*; the bridge line "I get to fill the gaps myself" is Claude's.
- Matt then edited the file himself. He added a bulleted list of reasons near the top (DIY, solo with a D&D feel, emergent play, rulings over rules that the kids can learn, wargame roots) and folded the "rules shopping" paragraph into How I got here. His edits stand as the current text.

### Still open
- "Adapting the module" text, board photo, "Getting to Hommlet". Matt said not to publish it yet.

---

## 2026-12-16 — Journey to Hommlet draft (ToEE in OD&D); eBay affiliate setup live

This entry continues the 12-15 session (see the entry below). Commits: `e8b1a9e`, `9a86c20`, `6ef367f`, `32d1261` (drafts) and `4f6fe9a` (affiliate, live). All pushed.

### Journey to Hommlet (draft, not published)
- Matt is adapting the **Temple of Elemental Evil to OD&D as a solo campaign on the Outdoor Survival board**, starting with T0 Journey to Hommlet (Greyhawk Grognard, linked and cited). New `guides` post, `posts/journey-to-hommlet/` with `draft: true`, system `Original Dungeons & Dragons` (spelled out so the slug stays clean).
- Matt's map placement notes (Verbobonc, Hommlet, the Moathouse, Nulb, the Temple) went in nearly verbatim under "Putting the campaign on the board".
- Matt's direction: "lets talk aobut the metagame of adapting it to original dnd why I chose that, and how I am doing it." The post is structured as **Why Original D&D** / **Adapting the module** (both TODOs for Matt, with prompts) / the board placements / Getting to Hommlet / links.
- A Claude-drafted "how does one person run all of this" section came from a message Matt meant for another session. He chose to keep it as a separate guide: `posts/how-to-solo-the-old-modules/` (`draft: true`), for Matt to rewrite with his real method.
- Matt: "then we will have an original dungeons and dragons series where I post the actual play." The series is not created yet: series entries have no draft flag and would show live empty.
- **OD&D tag:** slug `odnd`, displayed as "OD&D" through a new `TAG_LABELS` map in `utils/collections.ts`, because `&` would break `/tags/` URLs.
- **Unverified:** the Greyhawk Grognard page refused connections, so the post names no T0 author or description.

### Affiliate setup (live, `4f6fe9a`)
- Matt's eBay Partner Network campaign ID is 5339283517 (also in Claude's memory).
- `src/components/EbayLink.astro` builds an eBay search link with the campaign ID, `customid=aitd-<post>`, `rel="sponsored nofollow"` and a `title` tooltip (Matt asked for one: "an affiliate link that helps support the site"). The Hommlet draft uses it for Outdoor Survival, plus a disclosure line.
- New `/affiliate-disclosure/` page, linked in the footer. The Terms "Review copies and affiliate links" section and a new Privacy "Affiliate links" section were updated, both dated 15 December 2026. Matt approved the wording ("these are good") and said to push but not publish the post. Verified live with curl: the disclosure page returns 200, and both drafts return 404.

### Still open
- Hommlet: Matt's "why" and "how" text, a board photo, whether "Getting to Hommlet" moves to the first session post.
- The Guides index intro (and the About page's Guides line) still promise "Appendix N indexes".

---

## 2026-12-15 — Site cut to Shadowdark and Kal Arath; Thorek and Rollo removed

Content commits, all pushed (Netlify deploys `main`): `cc473eb`, `c81d2a3` and `bdf97aa` (Borb). No HANDOFF.md.

### What changed
- **Thorek and Rollo's vignettes removed** (`cc473eb`). Matt: "im not going going to usethe rollo and thorke stories as they are". Both posts deleted along with `posts/fractured-isles/`. The story URLs 301 to `/stories/`, and the now-empty `fractured-isles` and `rollo` tag pages 301 to `/tags/`. Links to them in the Tarot and Rolling Up Thorek posts were unlinked, with the text kept.
- **Everything that isn't Shadowdark or Kal Arath removed** (`c81d2a3`). Matt: "remove anything thats not shadowdark or kalarath story or content wise for now defintiely remove the fractured isles material", **keeping the Tarot post**. Deleted: Dolmenwood Appendix N, D&D Appendix N, the Mausritter scale guide, Rolling Up Thorek Duskworn and the Three Hearts and Three Lions review. Their URLs, `/systems/mausritter/` and 13 tag pages that were left empty 301 to their section indexes. I found them by diffing the built `dist/` page list before and after. The Tarot post's link to Rolling Up Thorek became plain text.
- **Kept:** Kal Arath sessions 1–4, Shadowdark sessions 1–2 (session 3 is still a draft), the Shadowdark essay, the Tarot post, and all characters (six Shadowdark, plus Borb).
- I pasted the original Thorek and Rollo texts into the chat for Matt to read. They're recoverable from `cc473eb^`.

### Decisions
- Matt will write **new Thorek and Rollo stories for a different game system (not chosen yet)**. Suggested clean slugs `/stories/thorek-duskworn/` and `/stories/rollo/`. If the old `convergence-*` slugs are reused instead, remove their redirects.

### Borb: no follow-up campaign
Matt: "no follow up campaign for borb we can edit the sit to remove that and just talk about the one shot session". Removed the essay's "Borb isn't done" section along with its TODO. Cut Borb's character page after the one-shot, dropping the Ravenmere sequel hooks (the ghost's conditions, Victor, the priest of Gede), and shortened his `note` to "Holds the Ravenmere signet ring."

Matt then added: "im goin to reuse borb as a magic user in my upcoming campaign though but it wont be the same dude". That's a new character with the same name. The existing `/characters/borb/` page stays as the one-shot witch, and the new Borb will need his own slug (noted in STATUS, `75b3593`).

### Tarot post removed
Matt: "you can just remove the tarot post from the site now actually" (this reverses keeping it earlier in the session). Deleted it. Its URL, `/systems/dolmenwood-ose/` and the now-empty `book-of-antithesis`, `character-creation`, `convergence`, `dolmenwood` and `tarot` tag pages 301 to their section indexes. No Dolmenwood or Convergence material is left on the site. `/guides/` is now empty as well.

### Still open
- `/reviews/` and `/guides/` are now empty ("No reviews yet.") but still in the nav.

---

## 2026-11-29 — Convergence (Dolmenwood) campaign removed; Thorek and Rollo kept for the Fractured Isles

One commit, `9c9b465`, pushed and live (Netlify deploy verified with curl).

### What changed
Matt: "my dolmenwood campaign fell apart so I want to remove the dolmenwood from the stories section ... but I am going to repurpose Thorek and Rollo they will stay as part of the next campaign in my own world the fractured isles."
- **Deleted:** the Convergence series (`src/content/series/convergence.mdx`) and the Eloryn, Garreth Vale and Triste vignettes. This reverses the 11-17 choice to keep those three. `/series/convergence/` 301s to `/series/` and the three story URLs 301 to `/stories/` (`public/_redirects`).
- **Thorek and Rollo stay live as standalone stories** (Matt picked this over hiding them as drafts). Detached from the series, `dolmenwood`/`convergence` tags swapped for `fractured-isles`, and `system: 'Dungeons & Dragons 5.5e'` (Matt: "they will be under 5.5e dnd"). Spelled out because "D&D 5.5e" would slug to `/systems/d-d-5-5e/`. Files moved to `src/content/posts/fractured-isles/`; URLs unchanged (ids are leaf slugs). Their bodies never named Dolmenwood. Fixed Rollo's broken description ("knight. of the party.").
- **Kept, by Matt's choice:** Rolling Up Thorek Duskworn (video), Tarot Cards & Casting Bones (video) and Dolmenwood Appendix N. The tarot post's links to the deleted series and three stories are now plain text. These posts keep `/systems/dolmenwood-ose/`, `/tags/dolmenwood/` and `/tags/convergence/` alive.

### Also
Matt asked for an orc protection warrior surname (offered Ironhide, Stonejaw, Shieldbreaker, Gor'thak, Wallbreaker). No site work.

### Still open
- The two kept video posts still say "Convergence" and "Dolmenwood character sheet" (the Thorek post title includes "of Convergence"). Matt hasn't said whether to reword them.
- No Fractured Isles series exists yet; Thorek and Rollo join it when Matt has the campaign's first session.

---

## 2026-11-17 — Scope widened in the site copy; Inheritance removed; structure work deferred to December

This session worked through the orchestrator's 11-17 `HANDOFF.md` (from the MDG Growth strategy session). Two commits: `c4be894` (scope copy) and `c52808f` (Inheritance removal), pushed with this wrap.

### Scope audit and copy pass (`c4be894`)
- **Matt's correction to the handoff's wording:** "solo rgps are ttrpgs". The scope reads as solo play first (wargames and RPGs), widening to TTRPGs at large and the hobby. Copy never lists "solo RPGs" and "TTRPGs" as separate categories.
- **Philosophy and the occult:** nothing in the site description, categories, nav or type labels framed them as topics. The only hits are inside posts (the tarot guide and its follow-ups), which is the "woven in" case. Nothing changed.
- **Metadata widened** to "solo wargames, tabletop RPGs, and the hobby": the default meta description (`BaseLayout.astro`), the homepage schema description (`index.astro`, which also now ends "tips, and vlogs"), the RSS description, `package.json`, and the `/llms.txt` and `/llms-full.txt` intros.
- **About page** (`src/pages/about.astro`), two lines Matt approved in principle and Claude worded: "Solo play comes first, but you will also find TTRPGs in general, quick hobby tips, and vlogs here." and "I am also working on a cool ass hobby and game site called The Hobbinomicon." (Matt's own phrase; hobby tips stay on both sites, "a balance between the two"). Matt kept the self-transformation sentence.
- **Footer byline:** "A Matt Gilbert joint." already links to mattglbrt.com. Matt: it "can stay". The homepage tagline was left as is.

### Inheritance removed (`c52808f`)
Matt: "lets remove inheritance from the site". The series entry and the episode 1 draft are deleted. `/series/inheritance/` 301s to `/series/` (the page was live). **Borb's sheet is kept**, detached from the series, because the Borb solo campaign is still coming, just not as Inheritance (Matt: "it is coming its just not going ot be inheritance"). For the same reason the "Borb isn't done" section of the Shadowdark essay stays as written.

### Tried and reverted
Matt asked to remove the Garreth Vale, Triste and Eloryn Vale Convergence stories, then reversed it before commit ("i dont want to lose the work"). Everything was restored; nothing reached history. If they should come off the public site later, `draft: true` hides them without deleting.

### Decisions on structure
- **KDM videos live under Live Plays** as ordinary posts. No separate section, no schema groundwork (Matt declined it).
- **Vlogs section and Hobby in the top nav: wait until the videos exist** (Matt).
- **KDM channel** is renamed: "Alone in the Dungeon: KDM", https://www.youtube.com/channel/UC8605grw5cw-xlThSBW304g.
- **Subscriber counts:** 0 on both channels, no videos yet.

### Handoff items
Addressed: scope, philosophy/occult check, byline, KDM channel name and URL, subscriber counts. Carried into STATUS: the Substack subscribe button (needs the publication URL), the December production calendar, the undecided solo-to-general mix. The handoff is folded into STATUS and deleted.

### Still open
- The strategy docs still need the subscriber counts and the channel rename copied in (for the orchestrator; `../strategy/brands/alone-in-the-dungeon.md` is outside this repo).
- There's still no `mdggrowth/PROJECTS.md` board, so no row was updated.
- Planner: "Pick up the 9 waiting handoffs" (Tue) is one of nine done, and "MDG baselines" (Thu) has the two subscriber counts but not hobbinomicon.com visitors. Both left unchecked.

---

## 2026-11-01 — Mac migration: Node via fnm, deps installed, build + dev smoke-tested

This was the first session on the Mac. It worked through the orchestrator's 10-31 `HANDOFF.md`. No site code changed.

### Handoff items (all four addressed)
1. **Dependencies.** `.nvmrc` pins 24.19.0, and the Mac has node v26.13.0. Claude installed `fnm` with Homebrew, then installed Node 24.19.0 through it. The pin was kept, not bumped to 26, to match production (Netlify reads `.nvmrc`; inferred). `npm install` finished clean apart from audit notices. npm 11's allowScripts skipped the install scripts for `esbuild` and `fsevents`. They were left unapproved because the build works without them. Claude's attempt to append the fnm hook to `~/.zshrc` was blocked by the permission classifier, so Matt added `eval "$(fnm env --use-on-cd --shell zsh)"` himself. Verified: a new zsh in the repo gives v24.19.0.
2. **Secrets.** There are no `.env` files, and none are needed: the contact form is Netlify Forms, GA4 is in the markup, and the build settings live in the Netlify dashboard.
3. **Windows leftovers.** A grep for `powershell`, `.ps1`, `.bat` and `C:\` found nothing outside `node_modules`/`.git`/`dist`.
4. **Smoke test.** `npm run build` (Astro + Pagefind) finished with no errors or warnings. Under `astro dev`, `/`, `/blog/`, `/guides/`, `/contact/` and `/live-plays/inheritance-episode-1/` (the draft) all return 200. `/posts/` gives a 404 locally, which is expected: the 301 lives only in Netlify `_redirects`.

The handoff is folded into STATUS and deleted. Matt declined the PSI follow-up ("just want to get any dependencies installed and make sure the mac migration is complete").

### Still open
- PSI on the Mausritter post and a normal post (unchanged).
- There's no `mdggrowth/PROJECTS.md` board on this Mac, so no row was updated (for the orchestrator).

---

## 2026-10-13 — Deploy checks closed; Mausritter resources section; 2-column tables fixed on phones

No handoff. Shipped as `e0662f6` and pushed. It was live about 60s later (the new section and CSS confirmed on the production page). That commit also carried the 09-30 STATUS/SESSION_LOG changes, which had never been committed.

### Deploy checks (the three carried over from 09-30)
- **Contact form: verified end to end.** Matt asked to close the checks, so Claude sent one real submission with curl (subject "Contact form delivery test 2026-10-13"). That reverses the 09-30 note saying Claude shouldn't submit it. Netlify returned 200. Matt confirmed the email arrived at `matt@hobbinomicon.com` and deleted the entry. The Netlify CLI couldn't list submissions (likely not logged in).
- **PSI mobile: homepage only.** The keyless PSI API had hit its shared daily quota, and the Chrome extension wasn't connected, so Matt ran it himself: **99 / 100 / 100 / 100**, FCP 1.5s, LCP 2.1s, TBT 50ms, CLS 0, SI 1.5s. The CLAUDE.md baseline is rewritten (previously 98, LCP 2.3s from 07-08). The Mausritter post and a normal post are still unmeasured.
- **Dolmenwood Appendix N tables.** Without a browser, Claude read the code instead. All five tables there have two columns. The 09-30 mobile rule (`display:block; overflow-x:auto` on *every* table) shrinks a table to its content width, so short 2-column tables would stop partway across the column. **Fix:** the phone rule and its `td` min-width now apply only to `table:has(th:nth-child(3))`. Two-column tables stay real tables at 100% width. Matt checked it on a phone: good.

### Mausritter resources section
Matt asked for a section at the bottom of `mausritter-scale-guide/index.mdx`: "Some Useful Things I've Been Using With My Kids for Our Mausritter Campaign", with six links: Tomb of a Thousand Doors (Plus One Exp), Field Guide of the Rittermarch, Bernpyle Zines, Mayfield, The Gnarled Warden of Faeroot Gaol (all ManaDawn Tabletop Games), and Stink City (Frau Knurrkater). The titles and makers came from each page's own title tag. No descriptions or play claims were added beyond Matt's heading. The section sits after "Now go steal a thimble.", so that line is no longer the last one; Matt was told and didn't object.

### Still open
- PSI on the Mausritter post and a normal post.
- `.claude/commands/wrap.md` still has the uncommitted edit that predates 09-30. It's left out again.

---


## 2026-09-30 — Mausritter scale guide shipped; tables styled; local dates fixed

The first session since 08-07. The post, the table styles, and the date fix were committed as `7e0a655` and pushed. The deploy was live about 45s later: the page returns 200, shows the correct date, and has the table CSS. After the deploy the contact form still answered POST with 200 (honeypot-filled test, so it was discarded).

### Not logged before (from git, not this session)
Three commits landed between the 08-07 wrap and today with no log entry: `dcb778c` (.gitattributes, ignore local Claude settings), `a515dff` (Node 24.19.0 pinned locally and on Netlify), and `33d38c3` (**Astro 7.3.2 upgrade**). PSI hasn't been re-measured since the upgrade.

### The Mausritter post
- Matt supplied `~/Downloads/scale.md`, his GM scale reference for running Mausritter with minis. It became `src/content/posts/mausritter-scale-guide/index.mdx` (`type: guides`, `system: 'Mausritter'`, `gameType: tabletop-rpg`), titled "A Human Is Seventeen Mice Tall: A Mausritter Scale Guide." It's the first Mausritter content on the site.
- The rewrite follows `voice.md`'s polished register: zero em-dashes, Oxford commas, short headers, and a small ending ("Now go steal a thimble."). Every table and number was kept exactly as in the source. The em-dash placeholder cells became blanks.
- **No personal play history was invented.** Nothing says Matt has actually run Mausritter or run it for his kids. One closing line ("That last one gets them every time") was cut for that reason.
- Matt's edits: "The campaign villain." removed from both owl rows. The cat's base-size note became "Think of this as a dragon." The modeling sentence was cut from the cat's bestiary row. The rain line became "Every drop erupts in a wave." Matt also edited the file directly on disk during the session.
- The post was drafted with `draft: true`, then flipped to `false` on Matt's say-so.
- **Unverified:** the rulebook specifics come straight from Matt's notes and weren't checked against the book: "Mausritter 2.3, ch. 8", the 11 entries, the stat blocks, the 12" move, and the fireball ranges.

### Table styling (`src/styles/global.css`)
Matt said the tables looked cramped. The cause was that `.prose-body` had **no table rules at all**: browser defaults, no cell padding, and a 1.18rem serif squeezed into 680px. Fixed with CSS alone:
- System sans at 0.8em, 0.6/0.9em cell padding, a brass header rule, row striping, and a brighter first column.
- Tables with 4+ columns (`table:has(th:nth-child(4))`) break out to `min(60rem, 100vw − 4rem)` on screens at least 64rem wide.
- Below 48rem, every table becomes `display:block; overflow-x:auto`, with a `td` min-width of 8rem. Wide tables scroll inside their own box instead of widening the page.
- A rehype table-wrapper plugin was considered and skipped, because CSS was enough. Verified in Chrome at desktop width and in a 390px iframe: page scrollWidth 371 < 386 viewport, and the wide tables scroll inside themselves. **Site-wide, so the Dolmenwood Appendix N tables changed too.** That page wasn't eyeballed.

### Dates a day early in local dev
`formatDate` (`src/utils/collections.ts`) used `toLocaleDateString` without a timezone. Frontmatter dates parse as midnight UTC, so US local time rendered the previous day. **Production was never affected**, because Netlify builds in UTC (confirmed: live "2 August 2026" matches `date: 2026-08-02`). Fixed by adding `timeZone: 'UTC'`. The two inline reading-date formatters in `PostLayout.astro` now call `formatDate` too.

### Still open
- A real contact-form submission, to confirm the notification email lands. Still Matt's to do. Claude shouldn't submit the real form.
- `.claude/commands/wrap.md` still has an uncommitted edit that predates this session. It was deliberately left out of `7e0a655`.

---


## Archived: 2026-07-21 → 2026-08-07 (full entries in `SESSION_LOG_ARCHIVE.md`)

- **07-21** Everyway standard installed (CLAUDE.md, STATUS, log, `/orient` `/wrap`). Shadowdark session 2 ending drafted; session 3 scaffolded (frontmatter only); `CharacterCard` + `PartyGrid` components built.
- **07-22** Drafts preview under `npm run dev` only (single `isPublished` predicate in `utils/collections.ts`). GEO outputs ported from Hobbinomicon (`/llms.txt`, `/llms-full.txt`, per-post `.md`).
- **07-27** The six real Shadowdark sheets (Bram, Malchor, Pinch, Tragan, Morgan, Poke) entered; a `characters` collection with a page each; posts name their cast. Matt declined nav links for `/characters/` and `/series/` and an `/llms.txt` link.
- **08-02–03** First hobby post (Ravenmere Manor, played as a player); hero-image perf fix took it to 100.
- **08-04–05** Borb's sheet; the solo series named *Inheritance* with episode 1's preface (Inheritance later removed 11-17; Borb kept).
- **08-07** Contact form 404: Netlify only registers forms during a deploy's post-processing, so a new form needs a deploy after its markup exists. Fixed by redeploying, no code change.

---

