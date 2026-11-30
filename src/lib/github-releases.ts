import fallbackData from '../data/fallback-release.json' with { type: 'json' };

export const GITHUB_OWNER = 'ilhamsptr1';
export const GITHUB_REPO = 'ITube';
export const REPO_URL = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`;
export const DIRECT_LATEST_APK_URL = `${REPO_URL}/releases/latest/download/ITube.apk`;
export const GITHUB_RELEASES_API = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases?per_page=15`;
export const GITHUB_LATEST_API = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`;

export interface ReleaseSection {
  heading: string;
  items: string[];
}

export interface NormalizedRelease {
  version: string;
  tag: string;
  title: string;
  publishedAt: string | null;
  apkUrl: string;
  sizeBytes: number | null;
  sizeLabel: string | null;
  sha256: string | null;
  htmlUrl: string;
  sections: ReleaseSection[];
}

export interface ReleasesBundle {
  latest: NormalizedRelease;
  releases: NormalizedRelease[];
  source: 'github' | 'fallback';
  fetchedAt: string;
}

interface GitHubAssetApi {
  name?: string;
  size?: number;
  digest?: string | null;
  browser_download_url?: string;
}

export interface GitHubReleaseApi {
  tag_name?: string;
  name?: string;
  draft?: boolean;
  prerelease?: boolean;
  published_at?: string | null;
  html_url?: string;
  body?: string | null;
  assets?: GitHubAssetApi[];
}

export function formatBytes(bytes: number | null | undefined): string | null {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) {
    return null;
  }
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) {
    return `${mb.toFixed(1)} MB`;
  }
  const kb = bytes / 1024;
  return `${Math.round(kb)} KB`;
}

export function normalizeSha256(raw: string | null | undefined): string | null {
  if (!raw || typeof raw !== 'string') {
    return null;
  }
  const cleaned = raw.trim().replace(/^sha256:/i, '').toLowerCase();
  if (/^[a-f0-9]{64}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

export function normalizeVersion(tag: string | null | undefined): string {
  if (!tag) return '0.0.0';
  return tag.trim().replace(/^v/i, '');
}

/**
 * Parses release notes Markdown into grouped headings and list items while stripping
 * repetitive workflow trailer boilerplate attached by the release workflow.
 */
export function parseReleaseSections(markdown: string | null | undefined): ReleaseSection[] {
  if (!markdown || typeof markdown !== 'string') {
    return [];
  }

  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const sections: ReleaseSection[] = [];
  let current: ReleaseSection = { heading: 'Highlights', items: [] };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line === '---') break;
    if (line.startsWith('Install ITube.apk on Android')) break;

    const headingMatch = line.match(/^#{2,4}\s+(.+)$/);
    if (headingMatch) {
      if (current.items.length > 0) {
        sections.push(current);
      }
      current = { heading: headingMatch[1].trim(), items: [] };
      continue;
    }

    const bulletMatch = line.match(/^[-*]\s+(.+)$/);
    if (bulletMatch) {
      current.items.push(bulletMatch[1].trim());
    } else if (line.length > 0 && !line.startsWith('#')) {
      current.items.push(line);
    }
  }

  if (current.items.length > 0) {
    sections.push(current);
  }

  return sections;
}

export function normalizeGitHubRelease(raw: GitHubReleaseApi): NormalizedRelease | null {
  if (!raw || raw.draft || raw.prerelease || !raw.tag_name) {
    return null;
  }

  const tag = raw.tag_name.trim();
  const version = normalizeVersion(tag);
  const assets = Array.isArray(raw.assets) ? raw.assets : [];
  const apkAsset =
    assets.find((asset) => asset.name?.toLowerCase() === 'itube.apk') ??
    assets.find((asset) => asset.name?.toLowerCase().endsWith('.apk'));

  const sizeBytes = typeof apkAsset?.size === 'number' && apkAsset.size > 0 ? apkAsset.size : null;
  const apkUrl = apkAsset?.browser_download_url || `${REPO_URL}/releases/download/${tag}/ITube.apk`;

  return {
    version,
    tag,
    title: raw.name?.trim() || `ITube ${tag}`,
    publishedAt: raw.published_at ?? null,
    apkUrl,
    sizeBytes,
    sizeLabel: formatBytes(sizeBytes),
    sha256: normalizeSha256(apkAsset?.digest),
    htmlUrl: raw.html_url || `${REPO_URL}/releases/tag/${tag}`,
    sections: parseReleaseSections(raw.body),
  };
}

export function getFallbackReleases(): NormalizedRelease[] {
  return fallbackData.releases.map((item) => ({
    ...item,
    sha256: normalizeSha256(item.sha256),
    sizeLabel: item.sizeLabel ?? formatBytes(item.sizeBytes),
  }));
}

export function formatReleaseDate(iso: string | null | undefined, locale: 'id' | 'en'): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

export async function getReleasesBundle(
  fetchImpl: typeof fetch = fetch,
  apiUrl: string = GITHUB_RELEASES_API
): Promise<ReleasesBundle> {
  const fallbackReleases = getFallbackReleases();
  const fetchedAt = new Date().toISOString();

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);
    const response = await fetchImpl(apiUrl, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'ITube-Website/1.0',
      },
      signal: controller.signal,
    }).finally(() => clearTimeout(timer));

    if (!response.ok) {
      throw new Error(`GitHub API responded with status ${response.status}`);
    }

    const payload = (await response.json()) as GitHubReleaseApi[];
    if (!Array.isArray(payload)) {
      throw new Error('Unexpected GitHub releases payload');
    }

    const normalized = payload
      .map(normalizeGitHubRelease)
      .filter((item): item is NormalizedRelease => item !== null);

    if (normalized.length === 0) {
      throw new Error('No published APK releases returned by GitHub API');
    }

    return {
      latest: normalized[0],
      releases: normalized,
      source: 'github',
      fetchedAt,
    };
  } catch {
    return {
      latest: fallbackReleases[0],
      releases: fallbackReleases,
      source: 'fallback',
      fetchedAt,
    };
  }
}
