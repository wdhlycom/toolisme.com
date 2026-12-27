import { load as yamlParse } from 'js-yaml'
import { renderMarkdown } from './markdownReviews'

export interface AiAutoArticleFrontmatter {
  slug: string
  title: string
  tags: string[]
  summary: string
  date: string
  readTime: number
  /** Author display name. Defaults to Roamer Hu when omitted. */
  author?: string
  /** Pinned articles render as the featured card at the top of /zh/aiauto. */
  pinned?: boolean
}

export interface AiAutoArticle extends AiAutoArticleFrontmatter {
  markdownBody: string
}

function parseFrontmatter(raw: string): AiAutoArticle {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/)
  if (!match) {
    throw new Error('AI automation markdown file missing frontmatter block')
  }
  const frontmatter = yamlParse(match[1]) as Partial<AiAutoArticleFrontmatter>
  if (!frontmatter.slug || !frontmatter.title) {
    throw new Error('AI automation markdown missing required frontmatter (slug, title)')
  }
  return {
    slug: frontmatter.slug,
    title: frontmatter.title,
    tags: frontmatter.tags ?? [],
    summary: frontmatter.summary ?? '',
    date: frontmatter.date ?? '',
    readTime: frontmatter.readTime ?? 5,
    author: frontmatter.author ?? 'Roamer Hu',
    pinned: frontmatter.pinned ?? false,
    markdownBody: match[2],
  }
}

const modules = import.meta.glob<string>('./aiauto/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export const aiautoArticles: AiAutoArticle[] = Object.values(modules).map((raw) =>
  parseFrontmatter(raw as string),
)

export { renderMarkdown }
