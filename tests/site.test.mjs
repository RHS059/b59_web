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
test('only /chord redirects to the original app',()=>{
 const config=JSON.parse(readFileSync('vercel.json','utf8'))
 assert.deepEqual(config.redirects,[{source:'/chord',destination:'https://chord-private-staging.chirpy-zebra-8146.chatgpt.site/',permanent:false}])
 assert.equal(config.rewrites,undefined)
})
test('the homepage is a black sans-serif wordmark centered on white',()=>{
 const source=readFileSync('src/main.jsx','utf8')
 const style=readFileSync('src/styles.css','utf8')
 assert.ok(source.includes('<h1>BRAVOFIVENINE</h1>'))
 assert.doesNotMatch(source,/<ShrineCity|<Header|<Footer/)
 for(const rule of ['place-items:center','min-height:100svh','background:#fff','color:#000','Arial,Helvetica,sans-serif'])assert.ok(style.includes(rule),rule)
})
