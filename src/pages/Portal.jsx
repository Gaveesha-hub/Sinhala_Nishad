import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/Auth'
import { CLASSES } from '../config'
import { getEnrollments, enroll, leave } from '../lib/store'

export default function Portal() {
    const { session } = useAuth()
    const [, setTick] = useState(0)
    const mine = getEnrollments().filter(e => e.username === session.username)
    const isStudent = session.role === 'student'
    const act = fn => { fn(); setTick(t => t + 1) }

    return (
        <main className="max-w-6xl mx-auto px-5 pt-32 pb-24">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-8 bg-gradient-to-r from-brand-500/20 to-pink-500/10">
                <p className="text-white/60">ආයුබෝවන්,</p>
                <h1 className="text-3xl md:text-4xl font-extrabold gradient-text animate-shine inline-block">{session.name}</h1>
                <p className="mt-2 text-white/60">{isStudent ? `ඔබ එක්වී ඇති පන්ති: ${mine.length}` : 'ගුරුවරයා ලෙස Student Portal බලමින් සිටී.'}</p>
                {!isStudent && <Link to="/login" className="inline-block mt-3 text-gold hover:underline">Admin Panel සඳහා නැවත ලොගින් වන්න →</Link>}
            </motion.div>

            <h2 className="text-2xl font-bold mt-12 mb-6">📚 පන්ති</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {CLASSES.map(c => {
                    const e = mine.find(x => x.classId === c.id)
                    return (
                        <motion.div key={c.id} whileHover={{ y: -6 }} className="glass rounded-3xl p-6 space-y-2">
                            <p className="text-4xl font-extrabold gradient-text">{c.grade} ශ්‍රේණිය</p>
                            <h3 className="font-bold">{c.title}</h3>
                            <p className="text-white/60 text-sm">🗓 {c.schedule}</p>
                            <p className="text-white/60 text-sm">💰 {c.fee}</p>
                            {isStudent && (e ? (
                                <div className="pt-2">
                                    <p className="text-emerald-400 text-sm">✅ එක්වී ඇත ({e.mode})</p>
                                    <button onClick={() => act(() => leave(session.username, c.id))} className="text-xs text-rose-400 hover:underline mt-1">ඉවත් වන්න</button>
                                </div>
                            ) : (
                                <div className="flex gap-2 pt-2">
                                    {['Online', 'Physical'].map(m => (
                                        <button key={m} onClick={() => act(() => enroll(session.username, c.id, m))}
                                            className="flex-1 py-2 text-sm rounded-xl bg-brand-500 hover:bg-brand-600 transition">{m === 'Online' ? '💻' : '🏫'} {m}</button>
                                    ))}
                                </div>
                            ))}
                        </motion.div>
                    )
                })}
            </div>
        </main>
    )
}