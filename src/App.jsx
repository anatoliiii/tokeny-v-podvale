import { useState } from 'react'
import TopBar from './components/TopBar.jsx'
import Hero from './components/Hero.jsx'
import Lab from './components/Lab.jsx'
import About from './components/About.jsx'
import Posts from './components/Posts.jsx'
import Subscribe from './components/Subscribe.jsx'
import Article from './components/Article.jsx'
import ArticleQwen4 from './components/ArticleQwen4.jsx'
import ArticleMetavibecoding from './components/ArticleMetavibecoding.jsx'
import ArticleDeepSeek1214 from './components/ArticleDeepSeek1214.jsx'
import Glossary from './components/Glossary.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [view, setView] = useState('home')

  const openPost = (id) => {
    setView(id)
    window.scrollTo(0, 0)
  }

  const openGlossary = () => {
    setView('glossary')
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
        <TopBar onNav={goHome} onGlossary={openGlossary} />
        <Article onBack={() => goHome('#posts')} />
        <Footer />
      </>
    )
  }

  if (view === 'post2') {
    return (
      <>
        <TopBar onNav={goHome} onGlossary={openGlossary} />
        <ArticleQwen4 onBack={() => goHome('#posts')} onGlossary={openGlossary} />
        <Footer />
      </>
    )
  }

  if (view === 'post3') {
    return (
      <>
        <TopBar onNav={goHome} onGlossary={openGlossary} />
        <ArticleMetavibecoding onBack={() => goHome('#posts')} onGlossary={openGlossary} />
        <Footer />
      </>
    )
  }

  if (view === 'post4') {
    return (
      <>
        <TopBar onNav={goHome} onGlossary={openGlossary} />
        <ArticleDeepSeek1214 onBack={() => goHome('#posts')} onGlossary={openGlossary} />
        <Footer />
      </>
    )
  }

  if (view === 'glossary') {
    return (
      <>
        <TopBar onNav={goHome} onGlossary={openGlossary} />
        <Glossary onBack={() => goHome()} />
        <Footer />
      </>
    )
  }

  return (
    <>
      <TopBar onGlossary={openGlossary} />
      <Hero onOpenPost={() => openPost('post1')} />
      <Lab />
      <About />
      <Posts onOpenPost={() => openPost('post1')} onOpenPost2={() => openPost('post2')} onOpenPost3={() => openPost('post3')} onOpenPost4={() => openPost('post4')} />
      <Subscribe />
      <Footer />
    </>
  )
}
