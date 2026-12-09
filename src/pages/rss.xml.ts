import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postUrl } from '~/lib/posts';
import { profile } from '~/content/profile';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${profile.name} — Writing`,
    description: 'Notes from hands-on engineering work.',
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.excerpt,
      pubDate: p.data.publishDate,
      link: postUrl(p),
      categories: p.data.tags,
    })),
  });
}
