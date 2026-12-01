import type { APIRoute } from 'astro';
import { getReleasesBundle } from '../../lib/github-releases';

export const prerender = true;

export const GET: APIRoute = async () => {
  const bundle = await getReleasesBundle();
  const { htmlUrl: _omitHtmlUrl, ...publicLatest } = bundle.latest;

  return new Response(
    JSON.stringify({
      latest: publicLatest,
      source: bundle.source,
      fetchedAt: bundle.fetchedAt,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
      },
    }
  );
};
