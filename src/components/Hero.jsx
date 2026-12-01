import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
const letters = ['අ', 'ආ', 'ඇ', 'ඉ', 'උ', 'ක', 'ග', 'ම', 'ස', 'ත', 'ය', 'ර']

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden px-5 pt-24">
            <div className="absolute top-20 -left-20 w-96 h-96 bg-brand-500 rounded-full blur-3xl opacity-40 animate-blob" />
            <div className="absolute bottom-10 -right-20 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-30 animate-blob [animation-delay:3s]" />
            <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-amber-400 rounded-full blur-3xl opacity-20 animate-blob [animation-delay:6s]" />
            {letters.map((l, i) => (
                <span key={i} className="absolute text-4xl md:text-6xl font-extrabold text-white/10 animate-float select-none"
                    style={{ left: `${(i * 8.5) % 95}%`, top: `${(i * 23) % 85}%`, animationDelay: `${i * 0.5}s` }}>{l}</span>
            ))}
            <div className="relative z-10 text-center max-w-3xl">
                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    className="inline-block glass rounded-full px-5 py-2 text-sm mb-6">🎓 6 සිට 11 ශ්‍රේණි • Online & Physical</motion.p>
                <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="text-4xl md:text-7xl font-extrabold leading-tight">
                    සිංහල භාෂාව <span className="gradient-text animate-shine">ආදරයෙන්</span> ඉගෙන ගනිමු
                </motion.h1>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    className="mt-6 text-lg text-white/70">
                    නිශාද් සිරිවර්ධන සර් සමඟ සරල, රසවත්, ප්‍රතිඵල ලබාදෙන සිංහල පන්ති.
                </motion.p>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 }}
                    className="mt-10 flex gap-4 justify-center flex-wrap">
                    <Link to="/login" className="px-8 py-3 rounded-full bg-gradient-to-r from-brand-500 to-pink-500 font-semibold hover:scale-105 transition shadow-lg shadow-brand-500/40">පන්තියට එක්වන්න</Link>
                    <button onClick={() => document.getElementById('classes')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-3 rounded-full glass hover:bg-white/10 transition">පන්ති බලන්න</button>
                </motion.div>
            </div>
        </section>
    )
}