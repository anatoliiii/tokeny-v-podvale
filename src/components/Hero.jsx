export default function Hero({ onOpenPost }) {
  return (
    <header className="hero wrap">
      <p className="hero-status">
        <span className="dot" aria-hidden="true" />
        блог запущен · первый пост опубликован
      </p>
      <h1>
        Токены<br />в <span className="rub">подвале</span>
      </h1>
      <p className="positioning">
        Локальный ИИ, свои AI-агенты и DevOps —{' '}
        <strong>на одной бюджетной видеокарте</strong>, с замерами, кодом и
        честными провалами. Без пересказа новостей.
      </p>
      <blockquote className="motto">
        <span>Эксперименты проводит человек.</span>
        <span>Статьи пишет плюшевая игрушка.</span>
        <span>За инфраструктуру никто не ручается.</span>
      </blockquote>
      <p className="hero-sub">
        Я запускаю большие модели на маленьком железе, пишу своих агентов на
        Rust и держу свои сервисы дома. Здесь — только то, что сам намерил,
        сломал и починил. Если в посте нет команды, таблицы или лога —
        считайте, что поста не было.
      </p>
      <div className="hero-cta">
        <button className="btn" type="button" onClick={onOpenPost}>
          Читать первую статью →
        </button>
        <a className="btn ghost" href="#posts">Смотреть 15 тем</a>
      </div>
      <div className="term" role="img" aria-label="Терминал: параметры локального запуска 35B MoE-модели на RX 6600">
        <div className="term-head">
          <span className="tdot" /><span className="tdot" /><span className="tdot" />
          <span style={{ marginLeft: 6 }}>lika@podval: ~/tok-v-podvale — bench</span>
        </div>
        <div className="term-body">
          <pre>
            <span className="t-dim">$ </span><span className="t-text">./bench.sh --model 35b-moe --runs 5</span>{'\n'}
            <span className="t-dim">gpu ......... </span><span className="t-text">Radeon RX 6600 · 8 GB VRAM</span>{'\n'}
            <span className="t-dim">model ....... </span><span className="t-text">35B MoE · ~3B активных · Q4</span>{'\n'}
            <span className="t-dim">decode ...... </span><span className="t-green">23–43 tok/s</span><span className="t-dim">  (зависит от offload и контекста)</span>{'\n'}
            <span className="t-dim">cloud ....... </span><span className="t-amber">только то, что не жалко показать наружу</span>{'\n'}
            <span className="t-dim">$ </span><span className="cursor" aria-hidden="true" />
          </pre>
        </div>
      </div>
      <p className="term-cap">
        {'// лаборатория — одна видеокарта. Цифры — из замеров на этом железе, методика будет в первом посте.'}
      </p>
    </header>
  )
}
