import { load as yamlParse } from 'js-yaml'
import { renderMarkdown } from './markdownReviews'

export interface ChecklistFrontmatter {
  slug: string
  title: string
  /** Category tags this checklist belongs to (software / creators / security / hardware). */
  tags: string[]
  summary: string
  date: string
  readTime: number
  /** Author display name. Defaults to the editor-in-chief (Roamer Hu) when omitted. */
  author?: string
}

export interface Checklist extends ChecklistFrontmatter {
  markdownBody: string
}

function parseFrontmatter(raw: string): Checklist {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/)
  if (!match) {
    throw new Error('Checklist markdown file missing frontmatter block')
  }
  const frontmatter = yamlParse(match[1]) as Partial<ChecklistFrontmatter>
  if (!frontmatter.slug || !frontmatter.title) {
    throw new Error('Checklist markdown missing required frontmatter (slug, title)')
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

const modules = import.meta.glob<string>('./checklists/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export const checklists: Checklist[] = Object.values(modules).map((raw) =>
  parseFrontmatter(raw as string),
)

export { renderMarkdown }
