import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { WHATSAPP } from '../config'

const links = [['#home', 'මුල් පිටුව'], ['#features', 'විශේෂත්වය'], ['#classes', 'පන්ති'], ['#register', 'ලියාපදිංචිය']]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    useEffect(() => {
        const f = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f)
    }, [])
    return (
        <motion.nav initial={{ y: -80 }} animate={{ y: 0 }}
            className={`fixed top-0 inset-x-0 z-50 transition ${scrolled ? 'glass shadow-lg' : ''}`}>
            <div className="max-w-6xl mx-auto flex items-center justify-between px-5 py-4">
                <a href="#home" className="font-extrabold text-xl gradient-text animate-shine">Nishad Siriwardene</a>
                <div className="hidden md:flex gap-8 items-center">
                    {links.map(([h, t]) => <a key={h} href={h} className="hover:text-gold transition">{t}</a>)}
                    <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="px-5 py-2 rounded-full bg-brand-500 hover:bg-brand-600 transition">WhatsApp</a>
                </div>
                <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
            </div>
            {open && (
                <div className="md:hidden glass px-5 pb-4 flex flex-col gap-3">
                    {links.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
                </div>
            )}
        </motion.nav>
    )
}