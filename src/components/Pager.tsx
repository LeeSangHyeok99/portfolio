import { Link } from 'react-router-dom'
import { chapters } from '../data/chapters'

export interface PagerLink {
  to: string
  label: string
  title: string
}

export default function Pager({ prev, next }: { prev?: PagerLink; next?: PagerLink }) {
  if (!prev && !next) return null
  return (
    <nav className="page-foot" aria-label="페이지 이동">
      {prev && (
        <Link to={prev.to} className="pager pager-prev glow">
          <span className="muted small">← {prev.label}</span>
          <span className="pager-title">{prev.title}</span>
        </Link>
      )}
      {next && (
        <Link to={next.to} className="pager pager-next glow">
          <span className="muted small">{next.label} →</span>
          <span className="pager-title">{next.title}</span>
        </Link>
      )}
    </nav>
  )
}

export function chapterLink(path: string, label: string): PagerLink | undefined {
  const c = chapters.find((x) => x.path === path)
  return c && { to: c.path, label, title: `${c.no} ${c.title}` }
}

export function ChapterPager({ path }: { path: string }) {
  const i = chapters.findIndex((c) => c.path === path)
  const prev = chapters[i - 1]
  const next = chapters[i + 1]
  return (
    <Pager
      prev={prev && chapterLink(prev.path, '이전 챕터')}
      next={next && chapterLink(next.path, '다음 챕터')}
    />
  )
}
