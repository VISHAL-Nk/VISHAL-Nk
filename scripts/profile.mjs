import { writeFileSync } from 'node:fs'

const platforms = ['LeetCode', 'Codeforces', 'CodeChef']
function card(values, rows) {
  const columns = platforms.map((label, i) => {
    const count = rows.find(row => row.platform === label)?.note?.match(/\b(\d+) contests?\b/i)?.[1]
    const caption = count ? count + (count === '1' ? ' contest' : ' contests') : ''
    const color = i === 1 ? '#bf91f3' : '#70a5fd'
    return `
    <g transform="translate(${150 + 300*i} 0)">
      <text y="103" font-size="40" font-weight="700" fill="${color}">${values[i]}</text>
      <text y="184" font-size="25" font-weight="600" fill="${color}">${label}</text>
      <text y="222" font-size="21" fill="#38bdae">${caption}</text>
    </g>`
  }).join('')
  writeFileSync('assets/ratings.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="255" viewBox="0 0 900 255">
  <rect width="900" height="255" rx="9" fill="#1a1b27"/>
  <path d="M300 33v189M600 33v189" stroke="#e4e2e2" opacity=".65" stroke-width="1.5"/>
  <g fill="none" stroke="#70a5fd" stroke-linecap="round">
    <path d="M425 33a60 60 0 1 0 50 0" stroke-width="6"/>
    <g transform="translate(435 13)" stroke-width="3" stroke-linejoin="round">
      <path d="M6 2h18v7a9 9 0 0 1-18 0zM6 5H1q0 9 7 9M24 5h5q0 9-7 9M15 18v8M8 27h14"/>
    </g>
  </g>
  <g font-family="Segoe UI, Ubuntu, Helvetica Neue, sans-serif" text-anchor="middle">${columns}
  </g>
</svg>\n`)
}

async function json(url, options) {
  const response = await fetch(url, {signal: AbortSignal.timeout(25000), ...options})
  if (!response.ok) throw Error('HTTP '+response.status)
  return response.json()
}

async function ratings() {
  const feed = await json('https://vishal-nk-personal-portfolio.vercel.app/coding-stats.json')
  const values = platforms.map(name => feed.ratings.find(r => r.platform === name)?.value)
  if (!values.every(v => /^[1-9]\d{0,4}$/.test(v)) ||
      !platforms.every(name => feed.liveFrom?.includes(name.toLowerCase())) ||
      !(Date.parse(feed.asOf) > Date.now()-72*3600000)) throw Error('Incomplete or stale ratings')
  card(values.map(Number), feed.ratings)
}

// Keep the last successful SVG if a renderer is unavailable or returns an error card.
const sources = [
  ['streak', 'https://streak-stats.demolab.com?user=VISHAL-Nk&theme=tokyonight&hide_border=true', /Current Streak/i]
]

async function refresh(name, url, expected) {
  const res = await fetch(url, {signal: AbortSignal.timeout(35000)})
  if (!res.ok) throw Error('HTTP '+res.status)
  const svg = await res.text()
  if (!/<svg\b/i.test(svg) || !expected.test(svg) || !/<\/svg>\s*$/i.test(svg) ||
      /<(script|foreignObject|iframe|image)\b|\son\w+\s*=|javascript:|<!ENTITY/i.test(svg))
    throw Error('Unexpected SVG response')
  writeFileSync('assets/'+name+'.svg', svg)
}

await Promise.all([['ratings', ratings], ...sources.map(([name,...params]) =>
  [name, () => refresh(name,...params)])].map(async ([name,run]) => {
  try { await run() }
  catch (err) {
    console.error('::warning::Keeping previous '+name+' card. '+err.message)
    process.exitCode = 1
  }
}))
