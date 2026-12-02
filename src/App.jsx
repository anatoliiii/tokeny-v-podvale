import { useState } from 'react'
import TopBar from './components/TopBar.jsx'
import Hero from './components/Hero.jsx'
import Lab from './components/Lab.jsx'
import About from './components/About.jsx'
import Posts from './components/Posts.jsx'
import Subscribe from './components/Subscribe.jsx'
import Article from './components/Article.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [view, setView] = useState('home')

  const openPost = () => {
    setView('post1')
    window.scrollTo(0, 0)
  }

  const goHome = (hash) => {
    setView('home')
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash)
        if (el) el.scrollIntoView()
      }, 60)
    } else {
      window.scrollTo(0, 0)
    }
  }

  if (view === 'post1') {
    return (
      <>
        <TopBar onNav={goHome} />
        <Article onBack={() => goHome('#posts')} />
        <Footer />
      </>
    )
  }

  return (
    <>
      <TopBar />
      <Hero onOpenPost={openPost} />
      <Lab />
      <About />
      <Posts onOpenPost={openPost} />
      <Subscribe />
      <Footer />
    </>
  )
}
