import { Link } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CLASSES } from '../config'

const colors = ['from-violet-500 to-fuchsia-500', 'from-sky-500 to-indigo-500', 'from-emerald-500 to-teal-500', 'from-amber-500 to-orange-500', 'from-pink-500 to-rose-500', 'from-cyan-500 to-blue-500']

export default function Classes() {
    const [filter, setFilter] = useState('all')
    const shown = CLASSES.filter(c => filter === 'all' || c.mode === 'both' || c.mode === filter)
    return (
        <section id="classes" className="max-w-6xl mx-auto px-5 py-20">
            <h2 className="text-3xl md:text-5xl font-extrabold text-center">අපගේ <span className="gradient-text animate-shine">පන්ති</span></h2>
            <div className="flex justify-center gap-3 mt-8">
                {[['all', 'සියල්ල'], ['online', '💻 Online'], ['physical', '🏫 Physical']].map(([k, t]) => (
                    <button key={k} onClick={() => setFilter(k)}
                        className={`px-5 py-2 rounded-full transition ${filter === k ? 'bg-brand-500' : 'glass hover:bg-white/10'}`}>{t}</button>
                ))}
            </div>
            <motion.div layout className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {shown.map((c, i) => (
                        <motion.div layout key={c.id} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                            whileHover={{ y: -8, scale: 1.02 }} className="glass rounded-3xl overflow-hidden">
                            <div className={`bg-gradient-to-r ${colors[i % 6]} p-6`}>
                                <p className="text-sm opacity-80">ශ්‍රේණිය</p>
                                <p className="text-6xl font-extrabold">{c.grade}</p>
                            </div>
                            <div className="p-6 space-y-2">
                                <h3 className="font-bold text-lg">{c.title}</h3>
                                <p className="text-white/60 text-sm">🗓 {c.schedule}</p>
                                <p className="text-white/60 text-sm">💰 {c.fee} / මාසයකට</p>
                                <p className="text-sm">{c.mode === 'both' ? '💻 Online + 🏫 Physical' : c.mode === 'online' ? '💻 Online' : '🏫 Physical'}</p>
                                <Link to="/portal" className="inline-block mt-3 text-gold hover:underline">පන්තියට එක්වන්න →</Link>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </section>
    )
}