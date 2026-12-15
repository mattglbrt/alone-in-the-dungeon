import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Series = CollectionEntry<'series'>;
export type Character = CollectionEntry<'characters'>;
export type PostType = Post['data']['type'];

/*
  Drafts are hidden from the built site but visible in `npm run dev`, so a
  work-in-progress post can be previewed exactly as it will look once live —
  routes, cards, series nav and all. `import.meta.env.DEV` is true only under
  the dev server, so production builds are unaffected.

  Note this means `npm run preview` does NOT show drafts: it serves the output
  of `astro build`, where DEV is false. Use `npm run dev` to preview drafts.
*/
const isPublished = (p: Post) => import.meta.env.DEV || p.data.draft !== true;

export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', isPublished);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPostsByType(type: PostType): Promise<Post[]> {
  const posts = await getCollection(
    'posts',
    (p) => isPublished(p) && p.data.type === type,
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// getStaticPaths factory for the per-type [slug] pages, which are otherwise
// identical across live-plays/stories/reviews/guides/hobby
export function makePostStaticPaths(type: PostType) {
  return async function getStaticPaths() {
    const posts = await getCollection(
      'posts',
      (p) => isPublished(p) && p.data.type === type,
    );
    return posts.map((post) => ({
      params: { slug: post.id },
      props: { post },
    }));
  };
}

// Order posts by arc (following the given series order), then by episode
// within each arc. Posts without a series sort last.
export function sortByArcAndEpisode(posts: Post[], series: Series[]): Post[] {
  const seriesOrder = new Map(series.map((s, i) => [s.id, i]));
  return posts.sort((a, b) => {
    const arcA = seriesOrder.get(a.data.series ?? '') ?? series.length;
    const arcB = seriesOrder.get(b.data.series ?? '') ?? series.length;
    if (arcA !== arcB) return arcA - arcB;
    return (a.data.episode ?? 0) - (b.data.episode ?? 0);
  });
}

export async function getSeriesPosts(seriesSlug: string): Promise<Post[]> {
  const posts = await getCollection(
    'posts',
    (p) => isPublished(p) && p.data.series === seriesSlug,
  );
  return posts.sort((a, b) => (a.data.episode ?? 0) - (b.data.episode ?? 0));
}

// Narrative posts (type: 'stories') that dramatize a given live-play session
export async function getNarrativeVersions(sessionId: string): Promise<Post[]> {
  const posts = await getCollection(
    'posts',
    (p) => isPublished(p) && (p.data.sourceSessions ?? []).includes(sessionId),
  );
  return posts.sort((a, b) => (a.data.episode ?? 0) - (b.data.episode ?? 0));
}

export async function getFeaturedPost(posts: Post[]): Promise<Post | undefined> {
  return posts.find((p) => p.data.featured) ?? posts[0];
}

// Published-post count per series id, for "N episodes" labels on cards
export async function getSeriesPostCounts(): Promise<Map<string, number>> {
  const posts = await getCollection(
    'posts',
    (p) => isPublished(p) && p.data.series != null,
  );
  const counts = new Map<string, number>();
  for (const p of posts) {
    counts.set(p.data.series!, (counts.get(p.data.series!) ?? 0) + 1);
  }
  return counts;
}

export function seriesCountLabel(type: Series['data']['type'], count: number): string {
  const noun = { 'live-play': 'episode', stories: 'story', hobby: 'post' }[type];
  const plural = { 'live-play': 'episodes', stories: 'stories', hobby: 'posts' }[type];
  return `${count} ${count === 1 ? noun : plural}`;
}

export async function getAllSeries(): Promise<Series[]> {
  const all = await getCollection('series');
  return all.sort((a, b) => b.data.startDate.valueOf() - a.data.startDate.valueOf());
}

export async function getSeriesByType(type: Series['data']['type']): Promise<Series[]> {
  const all = await getCollection('series', (s) => s.data.type === type);
  return all.sort((a, b) => b.data.startDate.valueOf() - a.data.startDate.valueOf());
}

export async function getPostsByTag(tag: string): Promise<Post[]> {
  const posts = await getCollection(
    'posts',
    (p) => isPublished(p) && p.data.tags.includes(tag),
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getAllTagsWithCount(): Promise<{ tag: string; count: number }[]> {
  const posts = await getCollection('posts', isPublished);
  const counts = new Map<string, number>();
  for (const p of posts) {
    for (const t of p.data.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function getAllTags(posts: Post[]): string[] {
  const tags = new Set<string>();
  for (const p of posts) for (const t of p.data.tags) tags.add(t);
  return [...tags].sort((a, b) => a.localeCompare(b));
}

// "Dolmenwood (OSE)" -> "dolmenwood-ose"
export function systemToSlug(system: string): string {
  return system
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function getAllSystemsWithCount(): Promise<
  { slug: string; name: string; count: number }[]
> {
  const posts = await getCollection(
    'posts',
    (p) => isPublished(p) && p.data.system != null,
  );
  const map = new Map<string, { name: string; count: number }>();
  for (const p of posts) {
    const slug = systemToSlug(p.data.system!);
    const entry = map.get(slug);
    if (entry) entry.count++;
    else map.set(slug, { name: p.data.system!, count: 1 });
  }
  return [...map.entries()]
    .map(([slug, v]) => ({ slug, ...v }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export async function getPostsBySystem(slug: string): Promise<Post[]> {
  const posts = await getCollection(
    'posts',
    (p) =>
      isPublished(p) &&
      p.data.system != null &&
      systemToSlug(p.data.system) === slug,
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Tags whose display label can't be derived from the URL-safe slug.
const TAG_LABELS: Record<string, string> = {
  odnd: 'OD&D',
};

export function tagToLabel(tag: string): string {
  if (TAG_LABELS[tag]) return TAG_LABELS[tag];
  return tag.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
}

// Maps post type to its URL base path (no trailing slash)
export async function getAllCharacters(): Promise<Character[]> {
  const characters = await getCollection('characters');
  return characters.sort(
    (a, b) =>
      a.data.order - b.data.order ||
      a.data.sheet.name.localeCompare(b.data.sheet.name),
  );
}

/*
  Every post that names this character in its `characters` array, newest first.
  Drafts follow the same dev-only rule as everywhere else, so a character page
  under `npm run dev` shows the unpublished session they debut in.
*/
export async function getCharacterPosts(characterId: string): Promise<Post[]> {
  const posts = await getCollection(
    'posts',
    (p) => isPublished(p) && p.data.characters.includes(characterId),
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/*
  The cast of a single post, in the order the post lists them rather than
  roster order — a post can lead with whoever it is actually about. Ids with no
  matching character file are skipped rather than throwing, so a typo costs a
  missing link and not the build.
*/
export async function getPostCharacters(post: Post): Promise<Character[]> {
  if (post.data.characters.length === 0) return [];
  const all = await getCollection('characters');
  return post.data.characters
    .map((id) => all.find((c) => c.id === id))
    .filter((c): c is Character => c != null);
}

export function characterUrl(character: Character): string {
  return `/characters/${character.id}/`;
}

export function typeBasePath(type: PostType): string {
  const map: Record<PostType, string> = {
    'live-play': '/live-plays',
    review: '/reviews',
    stories: '/stories',
    hobby: '/hobby',
    guides: '/guides',
  };
  return map[type];
}

export function postUrl(post: Post): string {
  return `${typeBasePath(post.data.type)}/${post.id}/`;
}

export const TYPE_LABELS: Record<PostType, string> = {
  'live-play': 'Live Play',
  review: 'Review',
  stories: 'Stories',
  hobby: 'Hobby',
  guides: 'Guide',
};

export const STORY_KIND_LABELS: Record<NonNullable<Post['data']['storyKind']>, string> = {
  vignette: 'Vignette',
  chapter: 'Chapter',
};

export const TYPE_DESCRIPTIONS: Record<PostType, string> = {
  'live-play':
    'Raw recordings and recaps from the table — wargames, RPGs, and everything in between.',
  review:
    'Honest takes on games, books, and hobby products from a solo perspective.',
  stories:
    'Curated stories drawn from actual play. The pure fiction the dice create.',
  hobby: 'Completed projects and step-by-step guides from the painting desk.',
  guides:
    'Reading lists, Appendix N indexes, and reference guides for solo play.',
};

export const GAME_TYPE_LABELS: Record<string, string> = {
  'solo-wargame': 'Solo Wargame',
  'tabletop-rpg': 'Tabletop RPG',
  miniatures: 'Miniatures',
  both: 'Solo & Tabletop',
};

export const FORMAT_LABELS: Record<string, string> = {
  video: 'Video',
  text: 'Article',
  'image-gallery': 'Gallery',
  'text-with-images': 'Article',
};

export const STATUS_LABELS: Record<string, string> = {
  ongoing: 'Ongoing',
  completed: 'Completed',
  hiatus: 'On Hiatus',
};

// Frontmatter dates parse as midnight UTC. Format them in UTC too, or any
// machine west of Greenwich (local dev) shows every post a day early.
// Netlify builds in UTC, which is why production never showed it.
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
