// The blog's posts, from src/content/blog/*.md and *.mdx, newest first. A post with `draft: true` is built only by
// `astro dev`, with a "Draft" marker. A production build leaves drafts out: no page, no index entry, no
// marker, and nothing in the sitemap or the RSS feed.
//
// An .mdx post can show the site's own drawings between its paragraphs. It doesn't import them: the post's page
// hands them in (FIGURES in [slug].astro), and the feed hands in plain stand-ins, so the feed gets the words.
// Its front matter can name its share card (scripts/cards.mjs, public/og/<card>.png; the blog's otherwise) and a hero, a corridor drawn across the top of the page:
//   hero: { rooms: [{ state: asleep, label: dev }, ...], doormanAt: 1, pose: door, label: "what it shows" }
const files = import.meta.glob('../content/blog/*.{md,mdx}', { eager: true });
const raws = import.meta.glob('../content/blog/*.mdx', { eager: true, query: '?raw', import: 'default' });

// front matter dates arrive as a Date or an ISO string, depending on the YAML; keep the day
const isoDay = (v) => { const d = new Date(v); return Number.isNaN(d.getTime()) ? String(v) : d.toISOString().slice(0, 10); };
const wordsIn = (s) => (s || '').replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
// an .mdx post's words: its body without the front matter, imports or the drawings' tags
const mdxBody = (s) => (s || '').replace(/^---[\s\S]*?\n---\n/, '').replace(/^(import|export) .*$/gm, '').replace(/<[A-Z][\s\S]*?\/>|<\/?[A-Z][^>]*>/g, ' ');

export const POSTS = Object.entries(files)
  .filter(([path]) => !path.endsWith('/README.md'))
  .map(([path, m]) => {
    const fm = m.frontmatter || {};
    const mdx = path.endsWith('.mdx');
    const words = wordsIn(mdx ? mdxBody(raws[path]) : m.rawContent?.() ?? '');
    return {
      slug: path.split('/').pop().replace(/\.mdx?$/, ''),
      title: fm.title, description: fm.description, date: isoDay(fm.date), author: fm.author || 'Tobi Okedeji',
      hero: fm.hero || null, art: fm.art || null, card: fm.card || 'blog', draft: !!fm.draft, words, minutes: Math.max(1, Math.round(words / 230)),
      mdx, Content: m.Content, html: mdx ? null : m.compiledContent?.() ?? '',
    };
  })
  .filter((p) => import.meta.env.DEV || !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export const PUBLISHED = POSTS.filter((p) => !p.draft);
// The blog is built only once it has a post: until then there's no /blog/, no feed, and no Blog link.
export const BLOG = POSTS.length > 0;
export const fmtDate = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
