import { NavLink } from 'react-router-dom'
import { chapters } from '../data/chapters'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

export default function Sidebar() {
  return (
    <div className="sidebar-col">
      <aside className="sidebar">
        <div className="sidebar-head">
          <NavLink to="/" className="name">
            {profile.name}
          </NavLink>
          <p className="headline">
            {profile.job.company}
            <br />
            {profile.job.title}
          </p>
          <p className="period mono">{profile.job.period}</p>
        </div>

        <nav className="nav" aria-label="챕터">
          {chapters.map((c) => (
            <div key={c.path} className="nav-group">
              <NavLink to={c.path} end={c.path === '/'} className="nav-item">
                <span className="nav-no mono">{c.no}</span>
                <span>{c.title}</span>
              </NavLink>
              {c.path === '/projects' &&
                projects.map((p) => (
                  <NavLink key={p.slug} to={`/projects/${p.slug}`} className="nav-item nav-sub">
                    {p.title}
                  </NavLink>
                ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-foot">
          <a href={profile.contact.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={`mailto:${profile.contact.email}`}>Email</a>
        </div>
      </aside>
    </div>
  )
}
