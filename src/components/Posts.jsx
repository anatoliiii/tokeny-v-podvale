import { useMemo, useState } from 'react'
import { POSTS, PUBLISHED_POST, PUBLISHED_POST_2, PUBLISHED_POST_3, PUBLISHED_POST_4, RUBRICS, rubricLabel } from '../data/posts.js'

export default function Posts({ onOpenPost, onOpenPost2, onOpenPost3, onOpenPost4 }) {
  const [filter, setFilter] = useState('all')
  const counts = useMemo(() => {
    const c = { all: POSTS.length }
    POSTS.forEach((p) => { c[p.rubric] = (c[p.rubric] || 0) + 1 })
    return c
  }, [])
  const shown = filter === 'all' ? POSTS : POSTS.filter((p) => p.rubric === filter)

  return (
    <section className="wrap" id="posts">
      <div className="sec-head">
        <h2>Посты</h2>
        <span className="sec-note">{'// опубликовано: 4 · в плане ещё 15 — план ниже'}</span>
      </div>

      <div className="posts" style={{ marginBottom: 26 }}>
        <article className="post">
          <div className="post-num">01</div>
          <div>
            <h3>
              <button className="post-link" type="button" onClick={onOpenPost}>
                {PUBLISHED_POST.title}
              </button>
            </h3>
            <p>{PUBLISHED_POST.desc}</p>
            <div className="post-meta">
              <span className="tag rub-grabli">{PUBLISHED_POST.rubricLabel}</span>
              <span className="status pub">● {PUBLISHED_POST.statusLabel}</span>
              <button className="read-more" type="button" onClick={onOpenPost}>Читать →</button>
            </div>
          </div>
        </article>
        <article className="post">
          <div className="post-num">02</div>
          <div>
            <h3>
              <button className="post-link" type="button" onClick={onOpenPost2}>
                {PUBLISHED_POST_2.title}
              </button>
            </h3>
            <p>{PUBLISHED_POST_2.desc}</p>
            <div className="post-meta">
              <span className="tag rub-zamereno">{PUBLISHED_POST_2.rubricLabel}</span>
              <span className="status pub">● {PUBLISHED_POST_2.statusLabel}</span>
              <button className="read-more" type="button" onClick={onOpenPost2}>Читать →</button>
            </div>
          </div>
        </article>
        <article className="post">
          <div className="post-num">03</div>
          <div>
            <h3>
              <button className="post-link" type="button" onClick={onOpenPost3}>
                {PUBLISHED_POST_3.title}
              </button>
            </h3>
            <p>{PUBLISHED_POST_3.desc}</p>
            <div className="post-meta">
              <span className="tag rub-agenty">{PUBLISHED_POST_3.rubricLabel}</span>
              <span className="status pub">● {PUBLISHED_POST_3.statusLabel}</span>
              <button className="read-more" type="button" onClick={onOpenPost3}>Читать →</button>
            </div>
          </div>
        </article>
        <article className="post">
          <div className="post-num">04</div>
          <div>
            <h3>
              <button className="post-link" type="button" onClick={onOpenPost4}>
                {PUBLISHED_POST_4.title}
              </button>
            </h3>
            <p>{PUBLISHED_POST_4.desc}</p>
            <div className="post-meta">
              <span className="tag rub-agenty">{PUBLISHED_POST_4.rubricLabel}</span>
              <span className="status pub">● {PUBLISHED_POST_4.statusLabel}</span>
              <button className="read-more" type="button" onClick={onOpenPost4}>Читать →</button>
            </div>
          </div>
        </article>
      </div>

      <div className="filters" role="group" aria-label="Фильтр по рубрикам">
        {RUBRICS.map((r) => (
          <button
            key={r.id} type="button"
            className={'chip' + (filter === r.id ? ' on' : '')}
            onClick={() => setFilter(r.id)}
            aria-pressed={filter === r.id}
          >
            {r.label} <span className="n">{counts[r.id] || 0}</span>
          </button>
        ))}
      </div>

      <div className="posts">
        {shown.length === 0 ? (
          <div className="posts-empty">$ ls posts/ — пусто. В этой рубрике пока ничего не запланировано.</div>
        ) : shown.map((p) => {
          const idx = POSTS.indexOf(p)
          return (
            <article className="post" key={idx}>
              <div className="post-num">{String(idx + 1).padStart(2, '0')}</div>
              <div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="post-meta">
                  <span className={'tag rub-' + p.rubric}>{rubricLabel(p.rubric)}</span>
                  <span className={'status' + (p.status === 'wip' ? ' wip' : '')}>
                    {p.status === 'wip' ? '● ' + p.statusLabel : '○ ' + p.statusLabel}
                  </span>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
