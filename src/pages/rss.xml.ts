import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../data/posts';

export async function GET(context: APIContext): Promise<Response> {
  const posts = await getPosts();
  return rss({
    title: 'decky.win',
    description: 'Notes on the things Decky FX builds and runs.',
    site: context.site ?? 'https://decky.win',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${post.id}/`,
    })),
  });
}
