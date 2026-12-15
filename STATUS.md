# STATUS — Alone in the Dungeon · updated 2026-12-15

## Now
Live and deployed. **The site is cut to Shadowdark and Kal Arath for now** (Matt, 12-15), plus the Tarot post, which Matt kept. Live content:
- Kal Arath sessions 1–4
- Shadowdark sessions 1–2
- The Shadowdark essay
- The Tarot guide
- All characters: six Shadowdark, plus Borb

Every other post is deleted and redirected. That covers Thorek, Rollo, Rolling Up Thorek, both Appendix N posts, the Mausritter guide and the Three Hearts review. The copy keeps the wider scope (solo first, then TTRPGs and the hobby).

Matt wants to start posting again. Nothing is in flight in code.

## Next (ranked)
1. **New Thorek and Rollo stories.** Matt is writing new ones for a game system he hasn't picked yet. When the text arrives, post them as `stories` vignettes at clean slugs (`/stories/thorek-duskworn/`, `/stories/rollo/`). If the old `convergence-*` slugs are reused instead, drop their redirects in `public/_redirects`. Add a series if they belong to a campaign.
2. **Substack subscribe button.** It points at the Alone in the Dungeon publication and needs that URL from Matt (setup is on his Wed 12-16 planner). First issue Tue 19 Jan 2027.
3. **When the first videos exist** (regular publishing from the week of Mon 4 Jan 2027):
   - Hobby tips go in as `hobby` posts and the kit remake as a `guides` post, all `format: video`.
   - KDM videos go in as live-play posts with `system: Kingdom Death: Monster`.
   - Decide then: a `/vlogs/` section, and whether Hobby moves to the top nav.
4. **Shadowdark session 3** is still a frontmatter-only draft.

## Blockers
—

## Notes
- **Borb comes back as a different character.** Matt will reuse the name for a magic user in his upcoming campaign: "it wont be the same dude". The current `/characters/borb/` page is the one-shot dwarf witch. The new Borb needs a different slug (e.g. `borb-<campaign>`), or a decision to replace the old page.
- **Not decided:** the mix of solo to general content. Matt decides Sun 3 Jan 2027.
- **Goal:** the first 100 subscribers on the YouTube channel, and the same on the KDM channel.
- `draft: true` hides a post without deleting it. Deleted posts can be recovered from git: Thorek and Rollo at `cc473eb^`, the rest at `c81d2a3^`.

## Recently done
- 12-15 — **No Borb campaign** (Matt). The essay's "Borb isn't done" section and its TODO are removed, and Borb's character page ends at the one-shot (sequel hooks cut).
- 12-15 — **Cut to Shadowdark and Kal Arath** (`c81d2a3`, pushed). Five posts removed. Their URLs, `/systems/mausritter/` and 13 empty tag pages 301 to their section indexes.
- 12-15 — **Thorek and Rollo removed** (`cc473eb`, pushed). Their URLs 301 to `/stories/`.
- 11-29 — Convergence removed (`9c9b465`).
- 11-17 — Scope copy pass (`c4be894`) and Inheritance removed (`c52808f`).

## Reference
- **Netlify:** site id `1189528c-0e46-41fe-b567-01731cd8fea2`. There's no `netlify.toml`; build settings live in the dashboard. Pushing `main` deploys. A new form needs a deploy after its markup exists. Drafts show only under `npm run dev`.
- **KDM channel:** "Alone in the Dungeon: KDM", https://www.youtube.com/channel/UC8605grw5cw-xlThSBW304g.
- **Footer byline:** "A Matt Gilbert joint." links to mattglbrt.com.

## Open questions
- **`/reviews/` is empty** ("No reviews yet.") but still in the nav. Hide it until there's a review?
- **The Tarot post still describes the Convergence party** (Thorek, Rollo, Eloryn, Triste, Garreth; "The Party Converges"; "Thorek already has his Dolmenwood sheet"). Reword it to fit the new stories, or leave it as a period piece?
- **Borb's level 3 and AC 8 are Claude inferences.** Confirm them.
- **The homepage schema description says "tips, and vlogs"** before either exists. Trim it if December doesn't deliver.
