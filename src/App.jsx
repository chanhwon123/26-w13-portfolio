import { profile, projects } from './data/projects'
import './index.css'

const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`

function resolveScreenshotUrl(image) {
  const clean = String(image || '').replace(/^\/+/, '').replace(/^screenshots\//, '')
  return `${baseUrl}screenshots/${clean}`
}

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <span className="badge">Portfolio · 4W–12W</span>
        <h1>{profile.name}</h1>
        <p className="intro">{profile.intro}</p>
        {profile.github && (
          <a
            className="github-link"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub 프로필 보기 →
          </a>
        )}
      </header>

      <main className="container">
        <div className="section-head">
          <h2>결과물</h2>
          <span className="count">{projects.length}개</span>
        </div>

        <div className="grid">
          {projects.map((item) => (
            <article className="card" key={`${item.week}-${item.repo}`}>
              <div className="thumb-wrap">
                {item.image ? (
                  <img
                    src={resolveScreenshotUrl(item.image)}
                    alt={`${item.title} 스크린샷`}
                    className="thumb"
                    loading="lazy"
                  />
                ) : (
                  <div className="thumb-placeholder">이미지 준비 중</div>
                )}
              </div>

              <div className="card-body">
                <div className="card-top">
                  <span className="week">{item.week}주차</span>
                </div>
                <h3 className="card-title">{item.title}</h3>
                {item.summary && <p className="summary">{item.summary}</p>}
                {item.learned && (
                  <p className="learned">
                    <strong>배운 점:</strong> {item.learned}
                  </p>
                )}

                {item.tools?.length > 0 && (
                  <ul className="tags">
                    {item.tools.map((tool) => (
                      <li className="tag" key={tool}>
                        {tool}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="actions">
                  {item.url ? (
                    <a
                      className="btn primary"
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      배포 사이트
                    </a>
                  ) : (
                    <span className="btn disabled">배포 URL 미입력</span>
                  )}

                  {item.code && (
                    <a
                      className="btn ghost"
                      href={item.code}
                      target="_blank"
                      rel="noreferrer"
                    >
                      코드 보기
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}