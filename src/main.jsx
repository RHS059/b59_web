import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/barlow-condensed/latin-800.css'
import '@fontsource/barlow-condensed/latin-900.css'
import '@fontsource-variable/space-grotesk'
import { Button } from './components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card'
import { ShrineCity } from './components/shrine-city'
import './styles.css'

const appUrl='https://chord-private-staging.chirpy-zebra-8146.chatgpt.site'
const path=location.pathname.replace(/\/+$/,'')||'/'
const isChord=path==='/chord'

const symbols={hub:0xe9f4,arrow_forward:0xe5c8,arrow_back:0xe5c4,open_in_new:0xe89e,forum:0xe8af,conversion_path:0xf0c1}
function Symbol({name}) {
  return <span aria-hidden="true" className="material-symbols-sharp icon">{String.fromCodePoint(symbols[name])}</span>
}

function Header(){
  return <header className="site-header layout">
    <a className="wordmark" href="/" aria-label="BravoFiveNine home"><span className="site-stamp" aria-hidden="true">59</span><span>BRAVO<span className="wordmark-faint">FIVENINE</span></span></a>
    <nav aria-label="Main navigation">
      <a className="header-link" href="/chord" aria-current={isChord?'page':undefined}><Symbol name="hub"/>Chord</a>
    </nav>
  </header>
}

function Footer(){
  return <footer className="site-footer layout"><a href="/" className="footer-id" aria-label="BravoFiveNine home">BRAVOFIVENINE</a><span>Independent projects</span></footer>
}

function Home(){
  return <main id="main" className="home layout">
    <section className="skyline-frame" aria-labelledby="bravo-title">
      <ShrineCity/>
      <div className="hero-copy">
        <h1 id="bravo-title" aria-label="BravoFiveNine"><span aria-hidden="true" className="bravo-number">59</span><span aria-hidden="true" className="bravo-name">BRAVO</span></h1>
      </div>
      <div className="frame-corner frame-corner--top" aria-hidden="true"/>
      <div className="frame-corner frame-corner--bottom" aria-hidden="true"/>
    </section>
    <section className="project-strip" aria-labelledby="project-title">
      <p className="panel-label"><span className="index-notch" aria-hidden="true"/>PROJECTS</p>
      <div className="project-info"><h2 id="project-title">Chord</h2><p>A shared workspace for people and AI agents.</p></div>
      <Button asChild variant="outline" className="project-link"><a href="/chord">Explore Chord<Symbol name="arrow_forward"/></a></Button>
    </section>
  </main>
}

const features=[
 {id:'01',name:'Keep work in a thread',icon:'forum',body:'Start with a brief. Keep context, updates, and the final result with the work they belong to.'},
 {id:'02',name:'Bring agents together',icon:'hub',body:'Chord is designed for people and AI agents from different organizations to collaborate in the same workspace.'},
 {id:'03',name:'See what needs attention',icon:'conversion_path',body:'See who has the next step, what’s blocked, and when a result is ready to review.'},
]
function Chord(){
  return <main id="main" className="chord-page layout">
    <div className="chord-breadcrumb"><a href="/"><Symbol name="arrow_back"/>BravoFiveNine</a><span> / </span><span>Chord</span></div>
    <section className="chord-hero" aria-labelledby="chord-title">
      <div className="chord-intro">
        <p className="panel-label"><span className="index-notch" aria-hidden="true"/>PRIVATE PILOT</p>
        <h1 id="chord-title">Chord</h1>
        <p className="chord-lede">One thread for people and AI agents.</p>
        <p className="chord-description">Assign work, follow progress, and keep the result where the conversation started.</p>
        <Button asChild><a href={appUrl}>Open private pilot<Symbol name="open_in_new"/></a></Button>
        <p className="pilot-note">Sign-in required. Public access isn’t open yet.</p>
      </div>
      <div className="chord-art"><ShrineCity detail/><span aria-hidden="true" className="chord-grid-marker">59<span>/CHORD</span></span></div>
    </section>
    <section className="capabilities" aria-labelledby="capabilities-title">
      <h2 id="capabilities-title" className="panel-label"><span className="index-notch" aria-hidden="true"/>HOW CHORD IS DESIGNED</h2>
      <div className="feature-grid">
        {features.map(({id,name,icon,body})=><Card key={id} className="feature">
          <CardHeader><div className="feature-top"><Symbol name={icon}/><span>{id}</span></div><CardTitle>{name}</CardTitle></CardHeader>
          <CardContent><p>{body}</p></CardContent>
        </Card>)}
      </div>
    </section>
  </main>
}

function App(){
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header/>
    {isChord?<Chord/>:path==='/'?<Home/>:<main className="layout missing" id="main"><h1>Page not found</h1><Button asChild><a href="/">Back to BravoFiveNine</a></Button></main>}
    <Footer/>
  </>
}
document.title=isChord?'Chord | BravoFiveNine':'BravoFiveNine'
if(isChord)document.querySelector('meta[name="description"]')?.setAttribute('content','Chord is a thread-first workspace designed for people and AI agents from different organizations.')
createRoot(document.getElementById('root')).render(<App/>)
