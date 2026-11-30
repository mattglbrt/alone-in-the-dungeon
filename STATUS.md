# STATUS — Alone in the Dungeon · updated 2026-11-30

## Now
Live and deployed. The site copy carries the **wider scope** (Matt, 2026-11-17): solo play first (wargames and RPGs), then TTRPGs at large and the hobby. Solo RPGs are TTRPGs, so copy never lists them as separate categories. Philosophy and the occult are not topics.

**Convergence (Dolmenwood) is removed** (11-29, Matt: the campaign "fell apart"). **Thorek and Rollo** stay live as standalone stories (`posts/fractured-isles/`, system `Dungeons & Dragons 5.5e`, tag `fractured-isles`). They join Matt's next campaign in his own world, **the Fractured Isles**. **Inheritance** is removed too; the Borb solo campaign is still coming under another name.

Nothing is in flight in code. The next site work waits on December's videos.

## Next (ranked)
1. **Substack subscribe button.** Points at the Alone in the Dungeon publication (one `mattglbrt` account). Needs the publication URL from Matt. First issue Tue 19 Jan 2027.
2. **When the first videos exist** (production starts in December; regular publishing from the week of Mon 4 Jan 2027):
   - Hobby tips go in as `hobby` posts, the kit remake as a `guides` post, both `format: video`. No build needed.
   - KDM videos go in as live-play posts with `system: Kingdom Death: Monster`, linking the KDM channel.
   - Decide then: a `/vlogs/` section and moving Hobby to the top nav.
3. **Fractured Isles series** when Matt has its first session: a new series entry, with Thorek's and Rollo's vignettes attached (`series:` + `episode:`).
4. **The Borb solo campaign.** New series when Matt has its name and first session; attach Borb's sheet and fill the essay's link (`shadowdark-repaired-something-in-me/index.mdx:77` TODO).
5. **Shadowdark session 3** is still a frontmatter-only draft.

## Blockers
—

## Notes
- **Not decided:** the mix of solo to general content. The strategy doc proposes three in four uploads solo. Matt decides Sun 3 Jan 2027.
- **Goal:** the first 100 subscribers on the YouTube channel, and the same on the KDM channel.
- `draft: true` hides a post without deleting it.

## Recently done
- 11-29 — **Convergence removed** (`9c9b465`, live). Series and the Eloryn, Garreth Vale and Triste vignettes deleted; their URLs 301 to `/series/` and `/stories/`. Thorek and Rollo kept at the same URLs. The Rolling Up Thorek, Tarot & Casting Bones and Dolmenwood Appendix N posts kept (Matt). Session log compacted (`SESSION_LOG_ARCHIVE.md`).
- 11-17 — **Scope copy pass** (`c4be894`) and **Inheritance removed** (`c52808f`).
- 11-01 — **Mac migration done.** fnm + Node 24.19.0. Build, Pagefind and dev all clean.
- 10-13 — Deploy checks closed. Homepage PSI 99 / 100 / 100 / 100, LCP 2.1s.

## Reference
Netlify site id `1189528c-0e46-41fe-b567-01731cd8fea2`. No `netlify.toml`; build settings live in the dashboard. Pushing `main` deploys. **A new form needs a deploy after its markup exists.** Drafts show only under `npm run dev`.

**YouTube.** KDM channel: "Alone in the Dungeon: KDM", https://www.youtube.com/channel/UC8605grw5cw-xlThSBW304g. Subscribers on 11-17: 0 on both, no videos yet.

**Footer byline** is "A Matt Gilbert joint." linking to mattglbrt.com.

## Open questions
- **Reword the kept Dolmenwood posts?** Rolling Up Thorek's title still ends "of Convergence", and both video posts talk about the Convergence party and Thorek's Dolmenwood sheet.
- **Mausritter rulebook specifics are unverified** ("2.3, ch. 8", the 11 entries, the stat blocks, the 12" move, the fireball ranges).
- **Borb's level 3 and AC 8 are Claude inferences.** Confirm them.
- The homepage schema description says "tips, and vlogs" before either exists. Trim it if December doesn't deliver.
