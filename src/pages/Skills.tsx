import { Link } from 'react-router-dom'
import { ChapterPager } from '../components/Pager'
import { getChapter } from '../data/chapters'
import { getProject } from '../data/projects'
import { aiWays, skillsIntro, stackGroups } from '../data/skills'

function Where({ id }: { id: string }) {
  if (id === 'site') return <span>이 포트폴리오 사이트</span>
  const p = getProject(id)
  return p ? <Link to={`/projects/${p.slug}`}>{p.title}</Link> : null
}

export default function Skills() {
  const chapter = getChapter('/skills')

  return (
    <article className="page">
      <header className="page-head">
        <p className="eyebrow">
          {chapter.no} {chapter.title}
        </p>
        <h1>AI로 개발하는 방식</h1>
      </header>

      <section className="prose">
        {skillsIntro.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </section>

      <section className="block">
        <h2>일을 맡기고 확인하는 방법</h2>
        <ol className="steps">
          {aiWays.map((x) => (
            <li key={x.title} className="problem">
              <h3>{x.title}</h3>
              <p>{x.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="block">
        <h2>만들 때 쓴 기술</h2>
        <table className="results stack">
          <tbody>
            {stackGroups.flatMap((g) =>
              g.items.map((item, i) => (
                <tr key={item.name}>
                  <td className="muted small stack-group">{i === 0 ? g.label : ''}</td>
                  <th scope="row">{item.name}</th>
                  <td className="stack-where">
                    {item.where.map((id, j) => (
                      <span key={id}>
                        {j > 0 && ', '}
                        <Where id={id} />
                      </span>
                    ))}
                  </td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </section>

      <ChapterPager path="/skills" />
    </article>
  )
}
