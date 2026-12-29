# STATUS — Alone in the Dungeon · updated 2026-12-29

## Now
Live and deployed, and **ready for content posting from Fri 1 Jan 2027**. The site is cut to Shadowdark and Kal Arath (Matt, 12-15): Kal Arath sessions 1–4, Shadowdark sessions 1–2, the Shadowdark essay, and all characters (six Shadowdark plus Borb). Every other post is deleted and 301'd.

**There's no site work left; it's all content now** (checked live 12-29). **Matt is rethinking the content arcs** (12-29). Journey to Hommlet and the OD&D campaign are on hold. The Substack subscribe box is live on every post, video post types are tested end to end, and eBay affiliate links are live.

## Next (ranked)
1. **Matt sets the content arcs.** Wait for his direction, then plan posts and series around it. The solo-vs-general mix was due for a decision on Sun 3 Jan 2027.
2. **First videos** (regular publishing from the week of Mon 4 Jan 2027). Tested and ready (`11d5ef7`):
   - KDM sessions go in as `live-play`, `format: video`, `youtubeId`, and **`system: "Kingdom Death: Monster"` quoted**, because the colon breaks YAML otherwise.
   - **Hobby split (Matt, 12-29):** the daily hobby vlog lives on **The Hobbinomicon**, not here. AitD's Hobby section only takes hobby work tied to solo RPGs or TTRPGs. The kit remake goes in as `guides`, `format: video`.
   - Decide when there are a few videos: a `/vlogs/` section, and whether Hobby moves to the top nav.
3. **New Thorek and Rollo stories**, once Matt's text arrives: `stories` vignettes at `/stories/thorek-duskworn/` and `/stories/rollo/`. If the old `convergence-*` slugs are reused instead, drop their redirects in `public/_redirects`.
4. **Shadowdark session 3** is still a frontmatter-only draft.
5. **On hold:** Journey to Hommlet (`posts/journey-to-hommlet/`, draft; it still lacks "Adapting the module", a board photo and "Getting to Hommlet") and `posts/how-to-solo-the-old-modules/` (draft, for Matt to rewrite). Don't chase them. If they come back, create the OD&D series entry only when the first session post exists (series have no draft flag).

## Blockers
—

## Notes
- **Substack:** https://aloneinthedungeon.substack.com, linked from `components/Subscribe.astro` and the footer. First issue Tue 19 Jan 2027.
- **The nav hides Reviews, Guides and Hobby on its own** while they have no published posts (`components/Nav.astro`). Reviews and Guides are hidden now.
- **Inheritance is gone for good** (Matt, 12-29): "i have a new idea for that story". It was removed 11-17 and `/series/inheritance/` 301s to `/series/`. The new take goes into the content-arcs rethink. If it reuses the slug, drop those redirects.
- **Borb comes back as a different character** (a magic user in Matt's upcoming campaign: "it wont be the same dude"). He needs a new slug (e.g. `borb-<campaign>`) or a decision to replace `/characters/borb/`.
- **Goal:** 100 subscribers on the YouTube channel, and the same on the KDM channel.
- `draft: true` hides a post. Deleted posts can be recovered from git: Thorek and Rollo at `cc473eb^`, the rest at `c81d2a3^`.
- **Reference:** Netlify site `1189528c-0e46-41fe-b567-01731cd8fea2`; pushing `main` deploys; there's no `netlify.toml`. Drafts show only under `npm run dev`. KDM channel: https://www.youtube.com/channel/UC8605grw5cw-xlThSBW304g.

## Recently done
- 12-29 (later) — Substack marked done on the dashboard (Matt: "substack is set up now"). The stale Inheritance task was removed. Live site checked: subscribe links, hidden nav items and the new Hobby copy are all up.
- 12-29 — **Ready for Jan 1** (`11d5ef7`): Substack subscribe box and footer link; VideoObject schema gets thumbnail, upload date and embed URL; the nav hides empty sections; the "Appendix N indexes" promise removed from Guides, About and llms.txt. All three video post types tested with stubs. Hobby description reworded for the TTRPG-only scope.
- 12-16 — Hommlet "Why Original D&D" written (Matt) and edited.
- 12-15/16 — Affiliate setup live (`4f6fe9a`): `/affiliate-disclosure/` and `EbayLink.astro`. Each post using it still needs its own disclosure line.
- 12-15 — Site cut to Shadowdark and Kal Arath (`cc473eb`, `c81d2a3`, `b03414c`).

## Open questions
- **Borb's level 3 and AC 8 are Claude inferences.** Confirm them.
- **Hommlet, if it comes back:** there's no T0 author citation (the Greyhawk Grognard page didn't load), and three of Claude's readings in the copy need confirming (Chainmail 2001 vs 1971, the *Complete Druid's Handbook*, "I get to fill the gaps myself").
