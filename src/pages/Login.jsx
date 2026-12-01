import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/Auth'

export default function Login() {
    const [role, setRole] = useState('student')
    const [view, setView] = useState('portal')
    const [u, setU] = useState('')
    const [p, setP] = useState('')
    const [err, setErr] = useState('')
    const { signIn } = useAuth()
    const nav = useNavigate()

    const submit = e => {
        e.preventDefault()
        const v = role === 'teacher' ? view : 'portal'
        if (signIn(u.trim(), p, role, v)) nav(v === 'admin' ? '/admin' : '/portal')
        else setErr('පරිශීලක නාමය හෝ මුරපදය වැරදියි')
    }
    const input = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-500 transition'
    const tab = a => `flex-1 py-2 rounded-xl transition ${a ? 'bg-brand-500' : 'hover:bg-white/10'}`

    return (
        <main className="min-h-screen flex items-center justify-center px-5 pt-24 pb-10 relative overflow-hidden">
            <div className="absolute top-20 -left-20 w-96 h-96 bg-brand-500 rounded-full blur-3xl opacity-30 animate-blob" />
            <div className="absolute bottom-10 -right-20 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20 animate-blob" />
            <motion.form onSubmit={submit} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
                className="relative glass rounded-3xl p-8 w-full max-w-md space-y-4">
                <h1 className="text-3xl font-extrabold text-center">🔐 <span className="gradient-text animate-shine">Student Portal</span></h1>
                <div className="glass rounded-2xl p-1 flex gap-1">
                    <button type="button" className={tab(role === 'student')} onClick={() => setRole('student')}>🎓 සිසුවා</button>
                    <button type="button" className={tab(role === 'teacher')} onClick={() => setRole('teacher')}>👨‍🏫 ගුරුවරයා</button>
                </div>
                {role === 'teacher' && (
                    <div>
                        <p className="text-sm text-white/60 mb-1">පිවිසිය යුතු තැන තෝරන්න</p>
                        <div className="glass rounded-2xl p-1 flex gap-1">
                            <button type="button" className={tab(view === 'portal')} onClick={() => setView('portal')}>Student Portal</button>
                            <button type="button" className={tab(view === 'admin')} onClick={() => setView('admin')}>Admin Panel</button>
                        </div>
                    </div>
                )}
                <input className={input} placeholder="පරිශීලක නාමය (Username)" value={u} onChange={e => setU(e.target.value)} required />
                <input className={input} type="password" placeholder="මුරපදය (Password)" value={p} onChange={e => setP(e.target.value)} required />
                {err && <p className="text-rose-400 text-sm text-center">{err}</p>}
                <button className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-brand-500 to-pink-500 hover:opacity-90 transition">ඇතුල් වන්න</button>
                <p className="text-xs text-white/40 text-center">සිසුන්ගේ ගිණුම් සාදනු ලබන්නේ ගුරුවරයා විසිනි.<br />Demo: nishad / admin123 (ගුරු) • student1 / 1234 (සිසු)</p>
            </motion.form>
        </main>
    )
}