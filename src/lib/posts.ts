import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'post'>;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('post', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

/** Posts keep their original root-level URLs (/<slug>) so old links still work. */
export const postUrl = (post: Post) => `/${post.id}`;
