import { ChapterPager } from '../components/Pager'
import { getChapter } from '../data/chapters'
import { profile } from '../data/profile'

export default function Info() {
  const chapter = getChapter('/info')
  const { education, military, certificates, contact } = profile

  return (
    <article className="page">
      <header className="page-head">
        <p className="eyebrow">
          {chapter.no} {chapter.title}
        </p>
        <h1>기본 정보</h1>
      </header>

      <section className="block">
        <h2>학력과 병역</h2>
        <ul className="rows">
          {education.map((e) => (
            <li key={e.name} className="row">
              <span>
                {e.name}
                {e.detail && <span className="muted"> {e.detail}</span>}
              </span>
              <span className="mono muted">
                {e.period} {e.note}
              </span>
            </li>
          ))}
          <li className="row">
            <span>{military.status}</span>
            <span className="mono muted">{military.period}</span>
          </li>
        </ul>
      </section>

      <section className="block">
        <h2>자격증</h2>
        <ul className="rows">
          {certificates.map((c) => (
            <li key={c.name} className="row">
              <span>{c.name}</span>
              {c.note && <span className="muted">{c.note}</span>}
            </li>
          ))}
        </ul>
      </section>

      <section className="block">
        <h2>연락처</h2>
        <ul className="rows">
          <li className="row">
            <span>이메일</span>
            <a className="mono" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </li>
          <li className="row">
            <span>GitHub</span>
            <a className="mono" href={contact.github} target="_blank" rel="noreferrer">
              {contact.github.replace(/^https?:\/\//, '')}
            </a>
          </li>
        </ul>
      </section>

      <ChapterPager path="/info" />
    </article>
  )
}
