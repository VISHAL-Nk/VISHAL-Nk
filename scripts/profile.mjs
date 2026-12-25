import { readFileSync, writeFileSync } from 'node:fs'

const platforms = ['LeetCode', 'Codeforces', 'CodeChef']
const profiles = [
  ['leetcode', 'FFA116', 'https://leetcode.com/u/vishal-nk/'],
  ['codeforces', '3895DB', 'https://codeforces.com/profile/vishal-nk'],
  ['codechef', 'C59570', 'https://www.codechef.com/users/vishal_naik']
]

function update(section, content) {
  const source = readFileSync('README.md', 'utf8')
  const start = '<!-- '+section+' -->'
  const end = '<!-- /'+section+' -->'
  const i = source.indexOf(start)
  const j = source.indexOf(end)
  if (i < 0 || j <= i || i !== source.lastIndexOf(start) || j !== source.lastIndexOf(end))
    throw Error('Invalid README markers')
  writeFileSync('README.md', source.slice(0,i+start.length)+'\n'+content+'\n'+source.slice(j))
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
  const badges = platforms.map((name,i) => {
    const [logo,color,url] = profiles[i]
    const image = `https://img.shields.io/badge/${name}-${Number(values[i])}-30363d?style=flat&logo=${logo}&logoColor=${color}&labelColor=20252b`
    return `[![${name} ${values[i]}](${image})](${url})`
  })
  update('ratings', badges.join(' '))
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
  const duration = n => n + (n === 1 ? ' day' : ' days')
  update('activity', `🔥 Current streak **${duration(current)}** · Longest streak **${duration(longest)}** · **${total} contributions** in the past year`)
}

for (const run of [ratings, activity]) {
  try { await run() }
  catch (err) {
    console.error('::warning::Keeping previous '+run.name+' section. '+err.message)
    process.exitCode = 1
  }
}
