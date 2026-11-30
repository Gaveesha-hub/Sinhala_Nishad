import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/Auth'

const links = [['/', 'මුල් පිටුව'], ['/gallery', 'ගැලරිය'], ['/results', 'ප්‍රතිඵල'], ['/contact', 'සම්බන්ධ වන්න']]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const { session, signOut } = useAuth()
    const nav = useNavigate()
    useEffect(() => {
        const f = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', f)
        return () => window.removeEventListener('scroll', f)
    }, [])
    const cls = ({ isActive }) => `transition hover:text-gold ${isActive ? 'text-gold font-semibold' : ''}`
    const dash = session?.view === 'admin' ? '/admin' : '/portal'
    const out = () => { signOut(); setOpen(false); nav('/') }

    return (
        <motion.nav initial={{ y: -80 }} animate={{ y: 0 }}
            className={`fixed top-0 inset-x-0 z-50 transition ${scrolled || open ? 'glass shadow-lg' : ''}`}>
            <div className="max-w-6xl mx-auto flex items-center justify-between px-5 py-4">
                <Link to="/" className="font-extrabold text-xl gradient-text animate-shine">Nishad Siriwardene</Link>
                <div className="hidden md:flex gap-7 items-center">
                    {links.map(([h, t]) => <NavLink key={h} to={h} end className={cls}>{t}</NavLink>)}
                    {session ? (
                        <>
                            <Link to={dash} className="px-5 py-2 rounded-full bg-brand-500 hover:bg-brand-600 transition">{session.view === 'admin' ? 'Admin Panel' : 'Student Portal'}</Link>
                            <button onClick={out} className="text-white/60 hover:text-white">Logout</button>
                        </>
                    ) : (
                        <Link to="/login" className="px-5 py-2 rounded-full bg-gradient-to-r from-brand-500 to-pink-500 hover:opacity-90 transition">🔐 Student Portal</Link>
                    )}
                </div>
                <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
            </div>
            {open && (
                <div className="md:hidden px-5 pb-4 flex flex-col gap-3" onClick={() => setOpen(false)}>
                    {links.map(([h, t]) => <NavLink key={h} to={h} end className={cls}>{t}</NavLink>)}
                    {session ? (<><Link to={dash}>Dashboard</Link><button onClick={out} className="text-left">Logout</button></>) : <Link to="/login">🔐 Student Portal</Link>}
                </div>
            )}
        </motion.nav>
    )
}