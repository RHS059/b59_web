import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
test('the shipped artwork and UI declare only Shrine Gate and white',()=>{
 const allowed=new Set(['10121e','2d1827','7c2d32','c57b71','e2d3ce','ffffff'])
 for(const p of ['src/styles.css','src/components/shrine-city.jsx','public/mark.svg']){
  const colors=readFileSync(p,'utf8').matchAll(/#([0-9a-f]{6})\b/ig)
  for(const [,hex] of colors) assert(allowed.has(hex.toLowerCase()),hex)
 }
})
test('Vercel serves the Chord landing page without rewriting unrelated paths',()=>{
 const config=JSON.parse(readFileSync('vercel.json','utf8'))
 assert.deepEqual(config.rewrites,[{source:'/chord',destination:'/index.html'}])
})
test('the landing page keeps the pilot separate',()=>{
 const source=readFileSync('src/main.jsx','utf8')
 assert.match(source,/Sign-in required\. Public access isn’t open yet\./)
 assert.match(source,/const appUrl='https:\/\/chord-private-staging\.chirpy-zebra-8146\.chatgpt\.site'/)
 assert.doesNotMatch(source,/<iframe/)
})
