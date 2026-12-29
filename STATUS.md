# STATUS — Alone in the Dungeon · updated 2026-12-16

## Now
Live and deployed. **The site is cut to Shadowdark and Kal Arath for now** (Matt, 12-15), and nothing else. Live content:
- Kal Arath sessions 1–4
- Shadowdark sessions 1–2
- The Shadowdark essay
- All characters: six Shadowdark, plus Borb

Every other post is deleted and redirected. That covers Thorek, Rollo, Rolling Up Thorek, the Tarot guide, both Appendix N posts, the Mausritter guide and the Three Hearts review. The copy keeps the wider scope (solo first, then TTRPGs and the hobby).

Matt is posting again. Up next is an **Original D&D solo campaign** (ToEE on the Outdoor Survival board), beginning with the Journey to Hommlet post, which is a draft. **eBay affiliate links are live** (`/affiliate-disclosure/`, `EbayLink` component).

## Next (ranked)
1. **Finish the Journey to Hommlet draft** (`posts/journey-to-hommlet/`, `draft: true`, a `guides` post). **"Why Original D&D" is now written** (Matt's text, edited 12-16). Still waiting on Matt for **"Adapting the module"**, a board photo and "Getting to Hommlet". The map placements are done. Matt said not to publish it yet.
   - **Then an Original D&D actual-play series** (Matt, 12-15). Create the series entry when the first session post exists. Series have no `draft` flag, so an entry made early shows as an empty series on the live site. Link it from the Hommlet post.
   - **Spin-off guide drafted:** `posts/how-to-solo-the-old-modules/` (`draft: true`). Claude wrote it; Matt will rewrite it with how he actually solos.
2. **New Thorek and Rollo stories.** Matt is writing new ones for a game system he hasn't picked yet. When the text arrives, post them as `stories` vignettes at clean slugs (`/stories/thorek-duskworn/`, `/stories/rollo/`). If the old `convergence-*` slugs are reused instead, drop their redirects in `public/_redirects`. Add a series if they belong to a campaign.
3. **Substack subscribe button.** It points at the Alone in the Dungeon publication and needs that URL from Matt (setup is on his Wed 12-16 planner). First issue Tue 19 Jan 2027.
4. **When the first videos exist** (regular publishing from the week of Mon 4 Jan 2027):
   - **Hobby split (Matt, 12-29):** the daily hobby vlog lives on **The Hobbinomicon**, not here. AitD's Hobby section only takes hobby work tied to solo RPGs or TTRPGs (minis, terrain, props for a campaign), as `hobby` posts with `format: video` when there's a video. The kit remake goes in as a `guides` post, `format: video`.
   - KDM videos go in as live-play posts with `system: Kingdom Death: Monster`.
   - Decide then: a `/vlogs/` section, and whether Hobby moves to the top nav.
5. **Shadowdark session 3** is still a frontmatter-only draft.

## Blockers
—

## Notes
- **Borb comes back as a different character.** Matt will reuse the name for a magic user in his upcoming campaign: "it wont be the same dude". The current `/characters/borb/` page is the one-shot dwarf witch. The new Borb needs a different slug (e.g. `borb-<campaign>`), or a decision to replace the old page.
- **Content arcs are being rethought** (Matt, 12-29). Journey to Hommlet is on hold. Leave it a draft and don't chase the missing sections.
- **Not decided:** the mix of solo to general content. Matt decides Sun 3 Jan 2027.
- **Goal:** the first 100 subscribers on the YouTube channel, and the same on the KDM channel.
- `draft: true` hides a post without deleting it. Deleted posts can be recovered from git: Thorek and Rollo at `cc473eb^`, the rest at `c81d2a3^`, Tarot at the commit before its removal.

## Recently done
- 12-16 — **Hommlet "Why Original D&D" written** by Matt, restructured and tightened by Claude, then Matt added a list of reasons.
- 12-15/16 — **Affiliate setup live** (`4f6fe9a`): `/affiliate-disclosure/`, a footer link, Terms and Privacy updates, and `components/EbayLink.astro` (campaign ID, per-post customid, sponsored rel, tooltip). Each post using it still needs its own disclosure line.
- 12-15/16 — **Drafts:** Journey to Hommlet, How to Solo the Old Modules. New OD&D tag (`odnd`, displayed "OD&D").
- 12-15 — **Site cut to Shadowdark and Kal Arath** (`cc473eb`, `c81d2a3`, `b03414c`). Thorek, Rollo, Rolling Up Thorek, the Tarot post, both Appendix N posts, the Mausritter guide and the Three Hearts review removed, all 301'd. Borb's follow-up campaign dropped (`bdf97aa`).
- 11-29 — Convergence removed (`9c9b465`).

## Reference
- **Netlify:** site id `1189528c-0e46-41fe-b567-01731cd8fea2`. There's no `netlify.toml`; build settings live in the dashboard. Pushing `main` deploys. A new form needs a deploy after its markup exists. Drafts show only under `npm run dev`.
- **KDM channel:** "Alone in the Dungeon: KDM", https://www.youtube.com/channel/UC8605grw5cw-xlThSBW304g.
- **Footer byline:** "A Matt Gilbert joint." links to mattglbrt.com.

## Open questions
- **`/reviews/` and `/guides/` are empty** but still in the nav. Hide them until they have posts? The Guides intro and the About page also still promise "Appendix N indexes".
- **T0 citation:** the Greyhawk Grognard page wouldn't load, so the post names no author for T0. Add one if Matt wants.
- **Borb's level 3 and AC 8 are Claude inferences.** Confirm them.
- **Hommlet copy, three Claude readings to confirm:** teen-years Chainmail = WotC's 2001 game, while "give Chainmail a real shot" = the 1971 rules; "Druid's Handbook" = the 2e *Complete Druid's Handbook*; "I get to fill the gaps myself" is Claude's line.
- **The homepage schema description says "tips, and vlogs"** before either exists. Trim it if December doesn't deliver.
