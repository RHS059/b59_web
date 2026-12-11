import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/barlow-condensed/latin-800.css'
import '@fontsource/barlow-condensed/latin-900.css'
import '@fontsource-variable/space-grotesk'
import { Button } from './components/ui/button'
import { ShrineCity } from './components/shrine-city'
import './styles.css'

const appUrl='https://chord-private-staging.chirpy-zebra-8146.chatgpt.site'
const path=location.pathname.replace(/\/+$/,'')||'/'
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
  </main>
}

if(path==='/chord')location.replace(appUrl)
else createRoot(document.getElementById('root')).render(path==='/'?<Home/>:<main className="layout missing" id="main"><h1>Page not found</h1><Button asChild><a href="/">Back to BravoFiveNine</a></Button></main>)
