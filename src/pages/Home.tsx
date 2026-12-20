import { Link } from 'react-router-dom'
import { ChapterPager } from '../components/Pager'
import { chapters, getChapter } from '../data/chapters'
import { profile } from '../data/profile'

export default function Home() {
  const chapter = getChapter('/')

  return (
    <article className="page">
      <header className="page-head intro-head">
        <img className="portrait" src="/images/profile.jpg" alt={`${profile.name} 사진`} />
        <div>
          <p className="eyebrow">
            {chapter.no} {chapter.title}
          </p>
          <h1>{profile.name}</h1>
          <p className="lede">{profile.tagline}</p>
        </div>
      </header>

      <section className="prose">
        {profile.intro.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </section>

      <section className="block">
        <h2>목차</h2>
        <ol className="toc">
          {chapters
            .filter((c) => c.path !== '/')
            .map((c) => (
              <li key={c.path}>
                <Link to={c.path} className="toc-row glow">
                  <span className="toc-no mono">{c.no}</span>
                  <span>
                    <span className="toc-title">{c.title}</span>
                    <span className="toc-desc">{c.desc}</span>
                  </span>
                </Link>
              </li>
            ))}
        </ol>
      </section>

      <ChapterPager path="/" />
    </article>
  )
}
