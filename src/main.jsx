import React from 'react'
import { createRoot } from 'react-dom/client'
import { Button } from './components/ui/button'
import './styles.css'

const appUrl='https://chord-private-staging.chirpy-zebra-8146.chatgpt.site'
const path=location.pathname.replace(/\/+$/,'')||'/'
function Home(){
  return <main id="main" className="wordmark-home">
    <h1>BRAVOFIVENINE</h1>
  </main>
}

if(path==='/chord')location.replace(appUrl)
else createRoot(document.getElementById('root')).render(path==='/'?<Home/>:<main className="layout missing" id="main"><h1>Page not found</h1><Button asChild><a href="/">Back to BravoFiveNine</a></Button></main>)
