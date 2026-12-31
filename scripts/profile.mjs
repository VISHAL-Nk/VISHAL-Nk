import { writeFileSync } from 'node:fs'

const platforms = ['LeetCode', 'Codeforces', 'CodeChef']
function card(values, solved) {
  const columns = platforms.map((label, i) => {
    const count = solved[label]
    const caption = count + (count === 1 ? ' problem solved' : ' problems solved')
    const color = '#70a5fd'
    return `
    <g transform="translate(${150 + 300*i} 0)">
      <text y="65" font-size="40" font-weight="700" fill="${color}">${values[i]}</text>
      <text y="111" font-size="25" font-weight="600" fill="${color}">${label}</text>
      <text y="149" font-size="21" fill="#38bdae">${caption}</text>
    </g>`
  }).join('')
  writeFileSync('assets/contest-ratings.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="185" viewBox="0 0 900 185">
  <rect width="900" height="185" rx="9" fill="#1a1b27"/>
  <path d="M300 27v131M600 27v131" stroke="#e4e2e2" opacity=".65" stroke-width="1.5"/>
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
  // The portfolio's DSA total also includes GeeksforGeeks and InterviewBit.
  const leetcode = await json('https://leetcode.com/graphql', {
    method: 'POST',
    headers: {'content-type': 'application/json', referer: 'https://leetcode.com/u/vishal-nk/'},
    body: JSON.stringify({
      query: '{ matchedUser(username: "vishal-nk") { submitStats { acSubmissionNum { difficulty count } } } }'
    })
  })
  const accepted = leetcode.data?.matchedUser?.submitStats?.acSubmissionNum
  const competitive = feed.groups.find(group => group.label === 'Competitive')?.parts
  const solved = {
    LeetCode: accepted?.find(row => row.difficulty === 'All')?.count,
    Codeforces: competitive?.find(row => row.name === 'Codeforces')?.value,
    CodeChef: competitive?.find(row => row.name === 'CodeChef')?.value
  }
  if (!platforms.every(name => Number.isSafeInteger(solved[name]) && solved[name] >= 0))
    throw Error('Incomplete solved counts')
  card(values.map(Number), solved)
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
