const el = (id) => document.getElementById(id)
const pad = (n) => String(n).padStart(2, '0')
const hm = (n) => pad(Math.floor(n / 60)) + ':' + pad(n % 60)
const badge = (k) => `<i class="${k}"></i>${k[0].toUpperCase() + k.slice(1)}`
const dayName = (day) =>
  new Date(day.date).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
el('metrics').innerHTML = [
  ['Days', sample.days.length],
  ['Driving', hm(sample.days.reduce((n, d) => n + d.driving, 0))],
  ['Infringements', sample.infringements.length],
]
  .map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`)
  .join('')
el('legend').innerHTML = ['driving', 'work', 'availability', 'rest', 'unknown']
  .map((k) => `<span>${badge(k)}</span>`)
  .join('')
el('axis').innerHTML = Array.from(
  { length: 9 },
  (_, i) => `<span>${pad(i * 3)}</span>`,
).join('')
sample.days.forEach((day, i) => {
  const b = document.createElement('button')
  b.className = 'line'
  b.innerHTML = `<strong>${dayName(day)}${day.flags.length ? '<em>1 flag</em>' : ''}</strong><div class="track">${day.parts.map((p) => `<span class="${p.kind}" style="width:${(p.end - p.start) / 14.4}%" title="${p.kind} · ${hm(p.start)}–${hm(p.end)}"></span>`).join('')}</div><b>${hm(day.driving)}</b>`
  b.setAttribute(
    'aria-label',
    'Inspect ' +
      dayName(day) +
      ', ' +
      hm(day.driving) +
      ' driving, ' +
      day.flags.length +
      ' flags',
  )
  b.onclick = () => select(i)
  el('days').append(b)
})
function select(i) {
  const d = sample.days[i],
    s = sample.checks.rows[i]
  Array.from(el('days').children).forEach((b, j) =>
    b.setAttribute('aria-pressed', j === i),
  )
  el('activity').innerHTML =
    `<div class="flex"><h2>${dayName(d)}</h2><span class="sub">${d.parts.length} intervals</span></div>${d.parts.map((p) => `<div class="entry"><span>${badge(p.kind)}</span><time>${hm(p.start)} – ${hm(p.end)}</time><b>${hm(p.end - p.start)}</b></div>`).join('')}`
  const flag = d.flags.length
  el('checks').innerHTML =
    `<h2>Period checks</h2>${flag ? '<div class="alert"><h3>Driving limit exceeded</h3><p>Driving began at 08:30 and passed 4½ hours at 13:00. The 30-minute break at 13:30 did not reset the driving clock.</p></div>' : d.unknown ? '<div class="alert"><h3>Incomplete activity</h3><p>Five hours are unknown after 19:00. Review the gap before interpreting the totals.</p></div>' : '<div class="ok"><h3>No driving flag</h3><p>A one-hour break at 10:45 separates two drives of 4:00 and 3:30.</p></div>'}
 ${[
   ['Nonstop driving', s.nonstop, 270],
   ['Driving between breaks', s.longestDrive, 270],
   ['Work between breaks', s.longestWork, 360],
 ]
   .map(
     ([label, value, max]) =>
       `<div class="entry" style="grid-template-columns:1fr auto"><span>${label}</span><b class="${value > max ? 'warn' : ''}">${hm(value)} / ${hm(max)}</b></div>`,
   )
   .join('')}
 <details><summary>Country marks and breaks</summary><p>Start · ${s.begin.marks[0]?.country || 'No nearby mark'} &nbsp; End · ${s.endMarks.marks[0]?.country || 'No nearby mark'}</p><p>Recorded breaks · ${hm(s.breaks)}${s.shortBreak ? ' · ' + hm(s.required - s.breaks) + ' short' : ''}</p><p>${s.leftKnown && s.rightKnown ? 'The work clock includes driving and other work.' : 'Partial period. Total break requirement unverified.'}</p></details>`
}
select(1)
