import { Link } from 'react-router-dom'
import { ChapterPager } from '../components/Pager'
import { getChapter } from '../data/chapters'
import { letterIntro, stories } from '../data/letter'
import { getProject } from '../data/projects'

export default function Letter() {
  const chapter = getChapter('/letter')

  return (
    <article className="page">
      <header className="page-head">
        <p className="eyebrow">
          {chapter.no} {chapter.title}
        </p>
        <h1>자기소개서</h1>
        <p className="lede">{letterIntro}</p>
      </header>

      {stories.map((s) => {
        const p = s.project ? getProject(s.project) : undefined
        return (
          <section key={s.title} className="block prose story">
            <h2>{s.label}</h2>
            <h3 className="story-title">{s.title}</h3>
            {s.body.map((t) => (
              <p key={t}>{t}</p>
            ))}
            {p && (
              <p className="story-link">
                <Link to={`/projects/${p.slug}`}>관련 프로젝트: {p.title} →</Link>
              </p>
            )}
          </section>
        )
      })}

      <ChapterPager path="/letter" />
    </article>
  )
}
