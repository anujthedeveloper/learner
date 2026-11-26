import { useEffect, useMemo, useState } from 'react'
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from 'recharts'
import { Check, ChevronDown, LogOut } from 'lucide-react'
import { supabase } from './supabase.js'
import { subjects, subjectKeys, unitItems } from './syllabus.js'

const pct = (done, total) => (total === 0 ? 0 : Math.round((done / total) * 100))

function Bar100({ value }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
      <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${value}%` }} />
    </div>
  )
}

export default function Tracker({ user }) {
  const [done, setDone] = useState(new Set())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [active, setActive] = useState(subjects[0].id)
  const [open, setOpen] = useState({}) // kaun si unit khuli hai

  useEffect(() => {
    supabase
      .from('progress')
      .select('item_key')
      .then(({ data, error }) => {
        if (error) setError('Progress load nahi hui: ' + error.message)
        else setDone(new Set(data.map((r) => r.item_key)))
        setLoading(false)
      })
  }, [])

  async function toggle(key) {
    const wasDone = done.has(key)
    const next = new Set(done)
    wasDone ? next.delete(key) : next.add(key)
    setDone(next) // turant dikha do
    setError('')
    const { error } = wasDone
      ? await supabase.from('progress').delete().eq('item_key', key)
      : await supabase.from('progress').insert({ item_key: key })
    if (error) {
      setError('Save nahi hua: ' + error.message)
      setDone(done) // wapas purani state
    }
  }

  const stats = useMemo(
    () =>
      subjects.map((s) => {
        const keys = subjectKeys(s)
        const d = keys.filter((k) => done.has(k)).length
        return { id: s.id, name: s.name, done: d, total: keys.length, value: pct(d, keys.length) }
      }),
    [done],
  )

  const overallDone = stats.reduce((a, s) => a + s.done, 0)
  const overallTotal = stats.reduce((a, s) => a + s.total, 0)
  const subject = subjects.find((s) => s.id === active)
  const activeStat = stats.find((s) => s.id === active)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-3xl px-4 py-6">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Learning Tracker</h1>
            <p className="mt-1 text-sm text-slate-400">
              {overallDone} / {overallTotal} topics complete ({pct(overallDone, overallTotal)}%)
            </p>
          </div>
          <button
            onClick={() => supabase.auth.signOut()}
            className="flex items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-1.5 text-sm text-slate-400 hover:text-white"
          >
            <LogOut size={15} /> Sign out
          </button>
        </header>

        <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(148,163,184,0.08)' }}
                  contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8 }}
                  formatter={(v) => [`${v}%`, 'Complete']}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {stats.map((s) => (
                    <Cell key={s.id} fill={s.id === active ? '#10b981' : '#334155'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <nav className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stats.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                s.id === active
                  ? 'border-emerald-500 bg-emerald-500/10 text-white'
                  : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              <div className="font-medium">{s.name}</div>
              <div className="text-xs opacity-70">{s.value}%</div>
            </button>
          ))}
        </nav>

        {error && <p className="mt-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
        {loading && <p className="mt-6 text-slate-400">Progress load ho rahi hai…</p>}

        {!loading && (
          <section className="mt-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <Bar100 value={activeStat.value} />
              </div>
              <span className="text-sm text-slate-400">
                {activeStat.done}/{activeStat.total}
              </span>
            </div>

            {subject.units.length === 0 && (
              <p className="rounded-xl border border-dashed border-slate-700 p-6 text-center text-slate-400">
                Is subject ka syllabus abhi add nahi hua.
              </p>
            )}

            {subject.units.map((unit, ui) => {
              const items = unitItems(subject.id, unit, ui)
              const d = items.filter((i) => done.has(i.key)).length
              const uKey = `${subject.id}-${ui}`
              const isOpen = open[uKey] ?? false

              // topics ko dobara group karna dikhane ke liye
              let cursor = 0
              const rows = unit.topics.map((topic) => {
                if (typeof topic === 'string') return { head: null, items: [items[cursor++]] }
                const slice = items.slice(cursor, cursor + topic.s.length)
                cursor += topic.s.length
                return { head: topic.t, items: slice }
              })

              return (
                <div key={uKey} className="rounded-xl border border-slate-800 bg-slate-900">
                  <button
                    onClick={() => setOpen({ ...open, [uKey]: !isOpen })}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-white">{unit.title}</div>
                      <div className="mt-2">
                        <Bar100 value={pct(d, items.length)} />
                      </div>
                    </div>
                    <span className="text-xs text-slate-400">
                      {d}/{items.length}
                    </span>
                    <ChevronDown size={18} className={`shrink-0 text-slate-400 transition ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="space-y-3 border-t border-slate-800 p-4">
                      {rows.map((row, ri) => (
                        <div key={ri}>
                          {row.head && <div className="mb-1 text-sm font-medium text-slate-300">{row.head}</div>}
                          <ul className={row.head ? 'space-y-1 pl-3' : 'space-y-1'}>
                            {row.items.map((item) => {
                              const checked = done.has(item.key)
                              return (
                                <li key={item.key}>
                                  <button
                                    onClick={() => toggle(item.key)}
                                    className="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left hover:bg-slate-800"
                                  >
                                    <span
                                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                                        checked ? 'border-emerald-500 bg-emerald-500 text-slate-950' : 'border-slate-600'
                                      }`}
                                    >
                                      {checked && <Check size={14} strokeWidth={3} />}
                                    </span>
                                    <span className={checked ? 'text-slate-500 line-through' : ''}>{item.label}</span>
                                  </button>
                                </li>
                              )
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </section>
        )}
      </div>
    </div>
  )
}
