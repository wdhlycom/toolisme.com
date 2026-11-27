import { load as yamlParse } from 'js-yaml'
import { renderMarkdown } from './markdownReviews'

export interface VpnEnArticleFrontmatter {
  slug: string
  title: string
  tags: string[]
  summary: string
  date: string
  readTime: number
  /** Author display name. Defaults to the editor-in-chief (Roamer Hu) when omitted. */
  author?: string
}

export interface VpnEnArticle extends VpnEnArticleFrontmatter {
  markdownBody: string
}

function parseFrontmatter(raw: string): VpnEnArticle {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/)
  if (!match) {
    throw new Error('VPN (EN) markdown file missing frontmatter block')
  }
  const frontmatter = yamlParse(match[1]) as Partial<VpnEnArticleFrontmatter>
  if (!frontmatter.slug || !frontmatter.title) {
    throw new Error('VPN (EN) markdown missing required frontmatter (slug, title)')
  }
  return {
    slug: frontmatter.slug,
    title: frontmatter.title,
    tags: frontmatter.tags ?? [],
    summary: frontmatter.summary ?? '',
    date: frontmatter.date ?? '',
    readTime: frontmatter.readTime ?? 5,
    author: frontmatter.author ?? 'Roamer Hu',
    markdownBody: match[2],
  }
}

const modules = import.meta.glob<string>('./vpn-en/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export const vpnEnArticles: VpnEnArticle[] = Object.values(modules).map((raw) =>
  parseFrontmatter(raw as string),
)

export { renderMarkdown }
