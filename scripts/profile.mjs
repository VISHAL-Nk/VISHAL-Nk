import { writeFileSync } from 'node:fs'

const platforms = ['LeetCode', 'Codeforces', 'CodeChef']
function card(file, labels, values) {
  const colors = ['#7dcfff', '#a8baff', '#bb9af7']
  const columns = labels.map((label, i) => `
    <g transform="translate(${150 + 300*i} 0)">
      <text y="38" font-size="21" fill="#c0caf5">${label}</text>
      <text y="86" font-size="36" fill="${colors[i]}" font-weight="bold">${values[i]}</text>
    </g>`).join('')
  writeFileSync('assets/'+file+'.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="112" viewBox="0 0 900 112">
  <rect width="900" height="112" rx="14" fill="#1a1b27"/>
  <path d="M300 24v64M600 24v64" stroke="#384160"/>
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

async function activity() {
  const query = `query { user(login:"VISHAL-Nk") { contributionsCollection {
    contributionCalendar { weeks { contributionDays { date contributionCount } } }
  } } }`
  const result = await json('https://api.github.com/graphql', {
    method: 'POST', headers: { Authorization: 'Bearer '+process.env.GH_TOKEN, 'Content-Type':'application/json' },
    body: JSON.stringify({query})
  })
  const today = new Date().toISOString().slice(0,10)
  const days = result.data.user.contributionsCollection.contributionCalendar.weeks
    .flatMap(w => w.contributionDays).filter(d => d.date <= today).slice(-365)
  if (days.length !== 365 || days.at(-1).date !== today) throw Error('Incomplete contribution calendar')
  let current = 0, longest = 0, total = 0
  for (const {date, contributionCount: count} of days) {
    if (!Number.isSafeInteger(count) || count < 0) throw Error('Invalid contribution count')
    total += count
    if (count) current++
    else if (date !== today) current = 0
    longest = Math.max(longest, current)
  }
  card('streak', ['Contributions', 'Current streak', 'Longest streak'],
    [total, ...[current,longest].map(n => n+(n===1?' day':' days'))])
}

for (const run of [ratings, activity]) {
  try { await run() }
  catch (err) {
    console.error('::warning::Keeping previous '+run.name+' card. '+err.message)
    process.exitCode = 1
  }
}
