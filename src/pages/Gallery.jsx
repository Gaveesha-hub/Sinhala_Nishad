import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import { GALLERY } from '../config'

const grads = ['from-violet-600 to-fuchsia-600', 'from-sky-600 to-indigo-600', 'from-emerald-600 to-teal-600', 'from-amber-500 to-orange-600']

export default function Gallery() {
    const [sel, setSel] = useState(null)
    return (
        <main>
            <PageHeader title="අපගේ" accent="ගැලරිය" sub="පන්ති කාමරයේ සහ උත්සව වල අපූරු මොහොත්" />
            <div className="max-w-6xl mx-auto px-5 pb-24 grid grid-cols-2 md:grid-cols-4 gap-4">
                {GALLERY.map((g, i) => (
                    <motion.button key={g.id} onClick={() => setSel(g)} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ delay: (i % 4) * 0.08 }} whileHover={{ scale: 1.05, rotate: 1 }}
                        className={`relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br ${grads[i % 4]} flex items-center justify-center`}>
                        {g.img ? <img src={g.img} alt={g.title} className="absolute inset-0 w-full h-full object-cover" /> : <span className="text-6xl">{g.emoji}</span>}
                        <span className="absolute bottom-0 inset-x-0 bg-black/50 p-2 text-sm">{g.title}</span>
                    </motion.button>
                ))}
            </div>
            <AnimatePresence>
                {sel && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)}
                        className="fixed inset-0 z-[60] bg-black/80 backdrop-blur flex items-center justify-center p-5">
                        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
                            className="glass rounded-3xl p-6 max-w-lg w-full text-center">
                            {sel.img ? <img src={sel.img} alt={sel.title} className="rounded-2xl w-full" /> : <div className="text-9xl py-10">{sel.emoji}</div>}
                            <p className="mt-4 text-lg font-semibold">{sel.title}</p>
                            <p className="text-white/50 text-sm mt-1">වසා දැමීමට ක්ලික් කරන්න</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    )
}