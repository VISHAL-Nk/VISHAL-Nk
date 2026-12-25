import { writeFileSync } from 'node:fs'

const platforms = ['LeetCode', 'Codeforces', 'CodeChef']
function card(file, labels, values) {
  const height = 112
  const accent = '#70a5fd'
  const columns = labels.map((label, i) => `
    <g transform="translate(${150 + 300*i} 0)">
      <text y="38" font-size="21" fill="#a9b1d6">${label}</text>
      <text y="86" font-size="36" fill="${accent}" font-weight="bold">${values[i]}</text>
    </g>`).join('')
  writeFileSync('assets/'+file+'.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${height}" viewBox="0 0 900 ${height}">
  <rect width="900" height="${height}" rx="14" fill="#1a1b27"/>
  <path d="M300 24v64M600 24v64" stroke="#414868"/>
  <g font-family="DejaVu Sans, sans-serif" text-anchor="middle">${columns}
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
  card('ratings', platforms, values.map(Number))
}

// Keep the last successful SVG if a renderer is unavailable or returns an error card.
const stats = 'https://github-readme-stats-fast.vercel.app/api'
const user = 'username=VISHAL-Nk&theme=tokyonight&hide_border=true'
const sources = [
  ['github-stats', stats+'?'+user+'&show_icons=true&include_all_commits=true', /Total Stars/i],
  ['languages', stats+'/top-langs/?'+user+'&layout=compact', /Most Used Languages|Top Languages/i],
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
