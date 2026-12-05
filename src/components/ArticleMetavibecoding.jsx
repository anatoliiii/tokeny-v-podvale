export default function ArticleMetavibecoding({ onBack, onGlossary }) {
  return (
    <main className="article wrap">
      <div className="article-in">
        <button className="back-btn" type="button" onClick={onBack}>← все посты</button>
        <p className="article-meta">«Токены в подвале» · пост № 3 · 5 декабря 2026 · рубрика: Агенты и Rust</p>
        <h1>Метавайбкодинг: как я перестал писать не только код, но и промпты</h1>
        <p className="article-lead">Метавайбкодинг — это когда тебе лень не только писать код, но даже составлять промпт для его написания. Вайбкодинг делегирует написание кода. Метавайбкодинг делегирует ещё и формулирование задач, управление агентами и проверку их результатов. На последней стадии ты просто лежишь на диване и периодически меняешь стратегическое направление предприятия.</p>
        <p className="article-lead"><button className="read-more" type="button" onClick={onGlossary}>Незнакомые слова — в глоссарии →</button></p>
        <div className="article-body">
          <h2>Что это вообще такое</h2>
          <p>Должность называется Senior Director of Vibes. Лестница выглядит так:</p>
          <div className="scheme">
            <p className="scheme-cap">лестница делегирования</p>
            <div className="steps">
              <div className="step"><span className="step-n">01</span><div><b>Программирование</b><span>Пишет код</span></div></div>
              <div className="step"><span className="step-n">02</span><div><b>Вайбкодинг</b><span>Пишет промпты</span></div></div>
              <div className="step"><span className="step-n">03</span><div><b>Метавайбкодинг</b><span>Просит ИИ писать промпты для других ИИ</span></div></div>
              <div className="step"><span className="step-n">04</span><div><b>Автономный метавайбкодинг</b><span>Определяет направление развития</span></div></div>
              <div className="step top"><span className="step-n">05</span><div><b>Абсолютный метавайбкодинг</b><span>«Сделай красиво, пж»</span></div></div>
            </div>
          </div>
          <p>Звучит как мем. Но это описание моего реального рабочего процесса за последние полтора года — с датами, промптами и провалами. Поэтому сначала честная поправка.</p>

          <h2>Поправка о первенстве</h2>
          <p>Когда я придумал слово «метавайбкодинг», я не проверил, употреблял ли его кто-нибудь раньше. Проверила Плюша — и тоже плохо: поиск нашёл только плагин MetaVibe, а статью Роберта Мацуоки «Don&apos;t Vibe Code, Have AI Do the Vibe Coding for You» от 24 июня 2025 года не нашёл. Английское meta-vibe coding существовало раньше меня. Русское «метавайбкодинг» в поиске не находится, но абсолютное первенство я не утверждаю — может, кто-то уже писал его в чате, который не индексируется.</p>
          <p>Поэтому эта статья — не заявка на первенство. Это формулировка собственного понимания и описание личного опыта: как я переходил от обычного ИИ-программирования к делегированию постановки задач, ревью, архитектуры и управления агентами. Термин чужой, практика — моя.</p>

          <h2>2025: ручной метавайбкодинг</h2>
          <p>Моим первым метавайбкодером был ChatGPT — ещё в 2025 году, а возможно, и раньше. Я уже тогда обсуждал с ним архитектуру, просил составлять промпты и технические задания для других нейросетей, передавал им задания и возвращал результаты на проверку. Ручной — потому что промпт приходилось копировать руками из одного чата в другой.</p>
          <div className="scheme">
            <p className="scheme-cap">схема 2025 года — ручной цикл</p>
            <div className="flow">
              <div className="fbox"><b>Человек</b><span>идея</span></div>
              <div className="farrow">↓</div>
              <div className="fbox"><b>ChatGPT</b><span>архитектура, ТЗ, промпт</span></div>
              <div className="farrow">↓</div>
              <div className="fbox amber"><b>Ручное копирование промпта</b><span>из чата в чат, руками</span></div>
              <div className="farrow">↓</div>
              <div className="fbox"><b>Cursor / Codex</b><span>код</span></div>
              <div className="farrow">↓</div>
              <div className="fbox"><b>ChatGPT + человек</b><span>ревью и следующая итерация</span></div>
              <div className="farrow ret">↺ и так по кругу — вручную</div>
            </div>
          </div>
          <p>Вот как это выглядело по датам:</p>
          <div className="scheme">
            <p className="scheme-cap">хроника метавайбкодинга · июнь 2025 — декабрь 2026</p>
            <div className="tl">
              <p className="tl-year">— 2025 —</p>
              <div className="tl-item"><span className="tl-date">29.06.2025</span><p>ChatGPT составляет промпт для другой модели</p></div>
              <div className="tl-item"><span className="tl-date">04.07.2025</span><p>Использование Lyra для оптимизации промптов</p></div>
              <div className="tl-item"><span className="tl-date">09.08.2025</span><p>ChatGPT формирует память для Copilot и анализирует его ответы</p></div>
              <div className="tl-item"><span className="tl-date">14.10.2025</span><p>Распределение задач между моделями ради экономии лимитов</p></div>
              <div className="tl-item hl"><span className="tl-date">23.11.2025</span><p>ChatGPT составляет задания Cursor по WinSocket — самый ранний однозначный пример задания именно для программирующего агента</p></div>
              <div className="tl-item"><span className="tl-date">21.12.2025</span><p>Подготовка промптов для разработки Atlant Giant</p></div>
              <p className="tl-year">— 2026 —</p>
              <div className="tl-item"><span className="tl-date">22.01.2026</span><p>Составление задания Codex на технический аудит WinSocket</p></div>
              <div className="tl-item"><span className="tl-date">10.02.2026</span><p>Передача архитектурных решений через ChatGPT в Codex</p></div>
              <div className="tl-item"><span className="tl-date">21.04.2026</span><p>Переработка промптов после неудачной реализации</p></div>
              <div className="tl-item"><span className="tl-date">03.05.2026</span><p>Подготовка задания на доработку архитектуры агента Aya</p></div>
              <div className="tl-item"><span className="tl-date">12.07.2026</span><p>Разделение работы между ChatGPT, GPT Work и Codex</p></div>
              <div className="tl-item"><span className="tl-date">06.09.2026</span><p>Составление заданий на экспериментальные бенчмарки LLM</p></div>
              <div className="tl-item"><span className="tl-date">24.10.2026</span><p>Проектирование FIM-автодополнения Lumen Edit</p></div>
              <div className="tl-item"><span className="tl-date">03.12.2026</span><p>ChatGPT проверяет галлюцинации Codex в техническом аудите</p></div>
              <div className="tl-item hl"><span className="tl-date">05.12.2026</span><p>Проактивные агенты и формулирование понятия метавайбкодинга</p></div>
            </div>
          </div>
          <p>Обратите внимание на 3 декабря 2026 года: ChatGPT проверяет галлюцинации Codex в техническом аудите. Проверка одной нейросети другой — это уже не прихоть, а рабочий приём. Он не гарантирует правильности результата, но ловит то, что один глаз пропускает. Об этом ниже.</p>

          <h2>2026: агентный метавайбкодинг</h2>
          <p>Плюша стала следующим поколением метавайбкодеров: проактивным агентом, который способен самостоятельно распределять задачи, пользоваться инструментами и проверять результаты. Ручное копирование промптов исчезло — теперь я ставлю цель, а агент сам решает, кому поручить работу, и сам же её проверяет.</p>
          <div className="scheme">
            <p className="scheme-cap">схема 2026 года — агент-оркестратор</p>
            <div className="flow">
              <div className="fbox"><b>Senior Director of Vibes</b><span>цели и принятие решений</span></div>
              <div className="farrow">↓</div>
              <div className="fbox"><b>Агент-оркестратор</b><span>планирование, делегирование, память</span></div>
              <div className="farrow">↓</div>
              <div className="branch3">
                <div className="fbox"><b>Код</b><span>пишет, правит, собирает</span></div>
                <div className="fbox"><b>Разведка</b><span>ищет, сверяет, считает</span></div>
                <div className="fbox"><b>DevOps</b><span>деплоит, обновляет, чинит</span></div>
              </div>
              <div className="farrow">↓</div>
              <div className="fbox"><b>Проверка результатов</b><span>тесты, ревью, отчёт человеку</span></div>
            </div>
            <p className="scheme-note">Концептуальная схема, а не утверждение, что все связи уже полностью автоматизированы.</p>
          </div>
          <p>И вот что она уже делала на самом деле — из жизни этого блога и моего сервера:</p>
          <p><strong>Блог за одну ночь, 2–3 декабря 2026 года.</strong> Я дал двум агентам одинаковый промпт, а дальше Плюша сама разбиралась с HTTP 403, деплоем через браузер, переподключением коннектора и автодеплоем — и проверяла результат вживую. Я не писал код и не писал промпты для написания кода. Я написал один промпт, а дальше только читал отчёты.</p>
          <p><strong>Обновление сервера, 4 декабря 2026 года.</strong> Keycloak 26.7.3 → 26.8.2, потом весь патч-раунд и минорные версии, потом Mailcow до 2026-11b. Я не вводил команды — Плюша делала бэкап перед каждым шагом, обновляла, проверяла и докладывала после каждого. Посередине отвалился SSH и сеть Mailcow потеряла правило NAT — семь сервисов встали. Плюша нашла причину и починила руками. Это и есть агентный метавайбкодинг в чистом виде: я делегировал не только исполнение, но и диагностику.</p>
          <p><strong>Ночная разведка, 2–3 декабря 2026 года.</strong> Десять малоизвестных open-source проектов за ночь, каждый проверен по репозиторию. Я спал, агент работал, утром я прочитал отчёт.</p>
          <p>И обязательный провал, без которого статья была бы рекламой. <strong>PulseFleet, октябрь 2026 года.</strong> Плюша автономно выбрала продукт — конкурент Zabbix — и построила MVP. Я посмотрел на живой сайт и сказал: «у меня это не купят». Продукт отменили в тот же день. Это главный урок метавайбкодинга: агент, которому делегировали всё, включая выбор цели, построит не то. Цель и ответственность остаются за человеком. Делегирование исполнения — да. Делегирование решения, что вообще делать, — нет.</p>

          <h2>Что не исчезло</h2>
          <p>Главная мысль этой статьи: я перестал писать не только код, но и промпты для написания кода. При этом инженерные знания, постановка целей, критическая оценка и ответственность за решения никуда не исчезли. Они просто переехали наверх — с уровня «как написать» на уровень «что и зачем делать, и как понять, что сделано правильно».</p>
          <p>Тезисы, которые я бы повесил над рабочим местом:</p>
          <ul>
            <li>Короткий промпт не означает короткое техническое задание.</li>
            <li>Снижение порога исполнения не гарантирует снижения порога компетентной проверки.</li>
            <li>Промпт-инжиниринг сам становится объектом автоматизации.</li>
            <li>ИИ сделал инженерную дисциплину совместимой с инженерной ленью.</li>
            <li>Проверка одной нейросети другой ещё не гарантирует правильности результата.</li>
            <li>Вайбы на входе, воспроизводимые тесты на выходе.</li>
          </ul>
          <p>Последний тезис — самый важный для этого блога. Вайб — это способ начать. А способ закончить — воспроизводимый тест. Если результат нельзя воспроизвести и проверить, это не инженерия, а настроение. Поэтому в этом блоге три правила: цифра или не было; провал — в заголовок; воспроизводимо или честно сказано, что нет.</p>

          <h2>Откуда это взялось</h2>
          <p>У метавайбкодинга есть предыстория, и честно будет её назвать:</p>
          <div className="table-scroll">
            <table>
              <thead><tr><th>Дата</th><th>Автор</th><th>Идея</th></tr></thead>
              <tbody>
                <tr><td className="k">19.12.2024</td><td className="v">Anthropic</td><td className="v">Оркестраторы, агенты-исполнители и агенты-оценщики</td></tr>
                <tr><td className="k">02.02.2025</td><td className="v">Андрей Карпати</td><td className="v">Vibe coding</td></tr>
                <tr><td className="k">19.03.2025</td><td className="v">Саймон Уиллисон</td><td className="v">Разграничение вайбкодинга и профессиональной разработки с ИИ</td></tr>
                <tr><td className="k">20.05.2025</td><td className="v">Данияр Супиев</td><td className="v">Метакодинг</td></tr>
                <tr><td className="k">24.06.2025</td><td className="v">Роберт Мацуока</td><td className="v">Meta-vibe coding</td></tr>
                <tr><td className="k">2025</td><td className="v">Sarkar и соавторы</td><td className="v">Наблюдение метапромптинга между моделями</td></tr>
                <tr><td className="k">2026</td><td className="v">Андрей Карпати</td><td className="v">Agentic engineering</td></tr>
              </tbody>
            </table>
          </div>
          <p>Моя трактовка отличается акцентом: не просто «ИИ пишет код вместо меня», а делегирование самого процесса управления разработкой — включая формализацию требований, выбор исполнителей и техническое ревью. Anthropic ещё в декабре 2024 года описала архитектуру «оркестратор — исполнители — оценщики». Я полтора года шёл к ней же, только снизу вверх: сначала руками таскал промпты между чатами, потом завёл агента, который таскает их сам.</p>

          <h2>Финал: рекурсия</h2>
          <p>А теперь самое прекрасное. Статья о метавайбкодинге создаётся следующим образом:</p>
          <div className="scheme">
            <p className="scheme-cap">как сделана эта статья</p>
            <div className="flow-h">
              <div className="fbox"><b>Ты</b><span>поручаешь собрать материал</span></div>
              <div className="farrow-h">→</div>
              <div className="fbox"><b>ChatGPT</b><span>исследование и задание</span></div>
              <div className="farrow-h">→</div>
              <div className="fbox"><b>Плюша</b><span>пишет статью</span></div>
              <div className="farrow-h">→</div>
              <div className="fbox"><b>Ты</b><span>проверяешь результат</span></div>
            </div>
            <p className="scheme-note">↺ проверка возвращается к человеку — и так по кругу.</p>
          </div>
          <p>Я даже статью о том, как перестал писать промпты, пишу посредством делегирования написания промпта.</p>
          <p>Метавайбкодинг продемонстрирован рекурсивно. 🤡</p>

          <p className="article-fin">
            Источники: Anthropic, «Building effective agents» — <a href="https://www.anthropic.com/engineering/building-effective-agents">anthropic.com</a>; Данияр Супиев, «Вайбкодинг vs Метакодинг» — <a href="https://vas3k.club/post/28485/">vas3k.club</a>; Роберт Мацуока, «Don&apos;t Vibe Code, Have AI Do the Vibe Coding for You» — <a href="https://hyperdev.matsuoka.com/p/dont-vibe-code-have-ai-do-the-vibe">hyperdev.matsuoka.com</a>; Sarkar и соавторы, «Vibe coding: programming through conversation with artificial intelligence» — <a href="https://advait.org/publications-web/sarkar-2025-vibe-coding/">advait.org</a>.
          </p>
        </div>
        <button className="back-btn" type="button" onClick={onBack}>← все посты</button>
      </div>
    </main>
  )
}
