import { useState } from 'react'
import { motion } from 'framer-motion'
import { CLASSES } from '../config'
import { getUsers, addStudent, deleteUser, getEnrollments } from '../lib/store'

export default function Admin() {
    const [tab, setTab] = useState('students')
    const [, setTick] = useState(0)
    const [f, setF] = useState({ name: '', username: '', password: '', grade: 6 })
    const [err, setErr] = useState('')
    const students = getUsers().filter(u => u.role === 'student')
    const enr = getEnrollments()
    const refresh = () => setTick(t => t + 1)

    const add = e => {
        e.preventDefault()
        const m = addStudent({ ...f, grade: Number(f.grade) })
        setErr(m || ''); if (!m) { setF({ name: '', username: '', password: '', grade: 6 }); refresh() }
    }
    const input = 'bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-brand-500 transition w-full'
    const tabCls = t => `px-5 py-2 rounded-full transition ${tab === t ? 'bg-brand-500' : 'glass hover:bg-white/10'}`

    return (
        <main className="max-w-6xl mx-auto px-5 pt-32 pb-24">
            <h1 className="text-3xl md:text-4xl font-extrabold">⚙️ <span className="gradient-text animate-shine">Admin Panel</span></h1>
            <div className="grid grid-cols-3 gap-4 mt-8 text-center">
                {[[students.length, 'සිසුන්'], [enr.length, 'ලියාපදිංචි'], [CLASSES.length, 'පන්ති']].map(([v, l]) => (
                    <div key={l} className="glass rounded-2xl p-5"><p className="text-3xl font-extrabold gradient-text">{v}</p><p className="text-white/60 text-sm">{l}</p></div>
                ))}
            </div>
            <div className="flex gap-3 mt-8">
                <button className={tabCls('students')} onClick={() => setTab('students')}>👨‍🎓 සිසුන්</button>
                <button className={tabCls('enroll')} onClick={() => setTab('enroll')}>📋 ලියාපදිංචි</button>
            </div>

            {tab === 'students' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 space-y-6">
                    <form onSubmit={add} className="glass rounded-3xl p-6 grid sm:grid-cols-5 gap-3 items-end">
                        <input className={input} placeholder="නම" required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
                        <input className={input} placeholder="Username" required value={f.username} onChange={e => setF({ ...f, username: e.target.value.trim() })} />
                        <input className={input} placeholder="Password" required value={f.password} onChange={e => setF({ ...f, password: e.target.value })} />
                        <select className={input} value={f.grade} onChange={e => setF({ ...f, grade: e.target.value })}>
                            {[6, 7, 8, 9, 10, 11].map(g => <option key={g} value={g} className="text-black">{g} ශ්‍රේණිය</option>)}
                        </select>
                        <button className="py-2 rounded-xl bg-gradient-to-r from-brand-500 to-pink-500 font-semibold">+ සිසුවා එක් කරන්න</button>
                        {err && <p className="text-rose-400 text-sm sm:col-span-5">{err}</p>}
                    </form>
                    <div className="glass rounded-3xl overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="text-white/50"><tr><th className="p-4">නම</th><th>Username</th><th>ශ්‍රේණිය</th><th></th></tr></thead>
                            <tbody>
                                {students.map(s => (
                                    <tr key={s.username} className="border-t border-white/10">
                                        <td className="p-4">{s.name}</td><td>{s.username}</td><td>{s.grade}</td>
                                        <td><button onClick={() => { deleteUser(s.username); refresh() }} className="text-rose-400 hover:underline pr-4">මකන්න</button></td>
                                    </tr>
                                ))}
                                {!students.length && <tr><td className="p-4 text-white/50" colSpan="4">සිසුන් නැත</td></tr>}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            )}

            {tab === 'enroll' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-3xl overflow-x-auto mt-6">
                    <table className="w-full text-left text-sm">
                        <thead className="text-white/50"><tr><th className="p-4">සිසුවා</th><th>පන්තිය</th><th>ක්‍රමය</th><th>දිනය</th></tr></thead>
                        <tbody>
                            {enr.map((e, i) => {
                                const s = getUsers().find(u => u.username === e.username); const c = CLASSES.find(x => x.id === e.classId)
                                return <tr key={i} className="border-t border-white/10"><td className="p-4">{s?.name || e.username}</td><td>{c?.grade} - {c?.title}</td><td>{e.mode}</td><td>{e.date}</td></tr>
                            })}
                            {!enr.length && <tr><td className="p-4 text-white/50" colSpan="4">තවමත් ලියාපදිංචි වීම් නැත</td></tr>}
                        </tbody>
                    </table>
                </motion.div>
            )}
        </main>
    )
}