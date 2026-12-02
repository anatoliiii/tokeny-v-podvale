export default function TopBar({ onNav }) {
  const nav = (hash) => (e) => {
    if (!onNav) return
    e.preventDefault()
    onNav(hash)
  }
  return (
    <div className="topbar">
      <div className="wrap topbar-in">
        <span className="prompt">
          <b>lika@podval</b>:<span className="path">~/tok-v-podvale</span>$
        </span>
        <nav className="nav">
          <a href="#about" onClick={nav('#about')}>о-блоге</a>
          <a href="#posts" onClick={nav('#posts')}>посты</a>
          <a href="#subscribe" onClick={nav('#subscribe')}>подписка</a>
        </nav>
      </div>
    </div>
  )
}
