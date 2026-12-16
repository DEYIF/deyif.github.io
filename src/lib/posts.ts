import { marked } from 'marked';

export interface BlogPost {
  slug: string;
  title: string;
  titleEn: string;
  date: string;
  category: string;
  tags: string[];
  summary: string;
  summaryEn: string;
  contentHtml: string;
  readingMinutes: number;
}

const rawModules = import.meta.glob('../content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(raw: string): { data: Record<string, unknown>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };

  const [, fmText, body] = match;
  const data: Record<string, unknown> = {};

  for (const line of fmText.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    let val = trimmed.slice(colonIdx + 1).trim();

    if (val.startsWith('[') && val.endsWith(']')) {
      data[key] = val
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else {
      val = val.replace(/^["']|["']$/g, '');
      data[key] = val;
    }
  }

  return { data, body };
}

marked.setOptions({
  breaks: false,
  gfm: true,
});

export function getAllPosts(): BlogPost[] {
  const posts: BlogPost[] = Object.entries(rawModules).map(([path, raw]) => {
    const slug = path.split('/').pop()?.replace(/\.md$/, '') || 'post';
    const { data, body } = parseFrontmatter(raw);
    const words = body.trim().length;
    const readingMinutes = Math.max(1, Math.round(words / 450));

    return {
      slug,
      title: String(data.title || slug),
      titleEn: String(data.titleEn || data.title || slug),
      date: String(data.date || '2026-01-01'),
      category: String(data.category || 'Note'),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      summary: String(data.summary || ''),
      summaryEn: String(data.summaryEn || data.summary || ''),
      contentHtml: marked.parse(body) as string,
      readingMinutes,
    };
  });

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}
