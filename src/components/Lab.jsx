const ROWS = [
  ['Видеокарта', <><b>Radeon RX 6600, 8 GB VRAM</b> — вся «инфраструктура» блога</>],
  ['Модели', '35B MoE (~3B активных параметров) локально; Qwen / Kimi / GLM / DeepSeek — по API, когда локальной мало'],
  ['Скорость', <><b>23–43 tok/s</b> на 35B MoE — потолок и провалы разбираются в постах №1–2</>],
  ['Стек', <span className="mono">llama.cpp · Ollama · LiteLLM · Open WebUI · Rust · Prometheus</span>],
  ['Формат поста', 'задача → методика → команды → таблица замеров → что сломалось → вывод «годно / не годно / годно, если…»'],
  ['Чего нет', 'новостей про ИИ, «введений в LLM», топов инструментов и обещаний «за 5 минут»'],
]

export default function Lab() {
  return (
    <section className="wrap" id="lab">
      <div className="sec-head">
        <h2>Лаборатория</h2>
        <span className="sec-note">{'// на чём всё это работает'}</span>
      </div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Параметр</th><th>Значение</th></tr></thead>
          <tbody>
            {ROWS.map((r, i) => (
              <tr key={i}><td className="k">{r[0]}</td><td className="v">{r[1]}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
