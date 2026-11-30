import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatBytes,
  getFallbackReleases,
  getReleasesBundle,
  normalizeGitHubRelease,
  normalizeSha256,
  parseReleaseSections,
} from '../src/lib/github-releases.ts';

test('formatBytes formats APK sizes cleanly', () => {
  assert.equal(formatBytes(18461619), '17.6 MB');
  assert.equal(formatBytes(512000), '500 KB');
  assert.equal(formatBytes(null), null);
  assert.equal(formatBytes(0), null);
});

test('normalizeSha256 strips prefix and validates 64 hex chars', () => {
  const valid = 'f09dbb61ff20cf96aaf61c9eb5f46db4c7918aa766fd3d724aeac08bed05b21e';
  assert.equal(normalizeSha256(`sha256:${valid.toUpperCase()}`), valid);
  assert.equal(normalizeSha256('not-a-hash'), null);
  assert.equal(normalizeSha256(undefined), null);
});

test('parseReleaseSections keeps notes and strips workflow footer', () => {
  const body = `### New
- Added instant update dialog.
- Improved channel picker.

### Fixed
- Fixed DNS fallback.

---

Install ITube.apk on Android. Installed copies receive this update directly inside ITube.`;

  const sections = parseReleaseSections(body);
  assert.equal(sections.length, 2);
  assert.deepEqual(sections[0], {
    heading: 'New',
    items: ['Added instant update dialog.', 'Improved channel picker.'],
  });
  assert.deepEqual(sections[1], {
    heading: 'Fixed',
    items: ['Fixed DNS fallback.'],
  });
});

test('normalizeGitHubRelease skips drafts and extracts ITube.apk asset', () => {
  assert.equal(normalizeGitHubRelease({ tag_name: 'v1.0.9', draft: true }), null);

  const normalized = normalizeGitHubRelease({
    tag_name: 'v1.0.9',
    name: 'ITube v1.0.9',
    published_at: '2026-12-01T10:00:00Z',
    html_url: 'https://github.com/ilhamsptr1/ITube/releases/tag/v1.0.9',
    body: '### New\n- Faster playback.',
    assets: [
      {
        name: 'ITube.apk',
        size: 19000000,
        digest: 'sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef',
        browser_download_url: 'https://github.com/ilhamsptr1/ITube/releases/download/v1.0.9/ITube.apk',
      },
    ],
  });

  assert.ok(normalized);
  assert.equal(normalized.version, '1.0.9');
  assert.equal(normalized.sizeLabel, '18.1 MB');
  assert.equal(normalized.sha256, '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef');
});

test('getReleasesBundle falls back cleanly on GitHub 403 rate limit', async () => {
  const mockFetch = async () => new Response('rate limit exceeded', { status: 403 });
  const bundle = await getReleasesBundle(mockFetch);

  assert.equal(bundle.source, 'fallback');
  assert.equal(bundle.latest.version, getFallbackReleases()[0].version);
  assert.ok(bundle.releases.length >= 9);
});
