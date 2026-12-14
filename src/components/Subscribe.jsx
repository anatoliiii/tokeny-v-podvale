import { useState } from 'react'

export default function Subscribe() {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    const v = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      setMsg({ kind: 'err', text: '$ error: это не похоже на email — проверьте адрес.' })
      return
    }
    setMsg({
      kind: 'ok',
      text: '$ note: email-рассылка ещё не подключена — анонсы пока в Telegram-канале t.me/mozgolika_pix. Адрес никуда не отправлен.',
    })
  }

  return (
    <section className="wrap" id="subscribe">
      <div className="sec-head">
        <h2>Подписка и контакты</h2>
        <span className="sec-note">{'// форма — заглушка: рассылка ещё не подключена'}</span>
      </div>
      <div className="sub-grid">
        <div>
          <p style={{ margin: 0, maxWidth: '56ch' }}>
            Один большой пост в 1–2 недели, без спама и «дайджестов ради дайджестов».
            Рассылка — email и RSS, анонсы и короткие заметки — в Telegram.
            Форма ниже — заглушка: подписка откроется в ближайшее время.
          </p>
          <form className="sub-form" onSubmit={submit} noValidate>
            <input
              type="email" name="email" placeholder="you@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)}
              aria-label="Email для подписки" autoComplete="email"
            />
            <button className="btn" type="submit">Подписаться</button>
          </form>
          <p className={'sub-msg' + (msg ? ' ' + msg.kind : '')} role="status">
            {msg ? msg.text : ''}
          </p>
        </div>
        <div className="channels">
          <div className="channel">
            <span className="name">этот сайт + RSS</span>
            <span className="role">дом и архив <span className="st">[вы здесь]</span></span>
          </div>
          <div className="channel">
            <span className="name">Habr</span>
            <span className="role">полные версии статей <span className="st">[к первому посту]</span></span>
          </div>
          <a className="channel" href="https://t.me/mozgolika_pix" target="_blank" rel="noopener noreferrer">
            <span className="name">Telegram</span>
            <span className="role">анонсы и заметки <span className="st">[t.me/mozgolika_pix]</span></span>
          </a>
          <a className="channel" href="https://github.com/anatoliiii" target="_blank" rel="noopener noreferrer">
            <span className="name">GitHub</span>
            <span className="role">код и скрипты замеров <span className="st">[в подготовке]</span></span>
          </a>
        </div>
      </div>
    </section>
  )
}
