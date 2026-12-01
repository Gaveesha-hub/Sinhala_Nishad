import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import { RESULTS } from '../config'

export default function Results() {
    const [year, setYear] = useState(RESULTS[0].year)
    const r = RESULTS.find(x => x.year === year)
    return (
        <main>
            <PageHeader title="විභාග" accent="ප්‍රතිඵල" sub="අපගේ සිසුන්ගේ ජයග්‍රහණ" />
            <div className="max-w-4xl mx-auto px-5 pb-24">
                <div className="flex justify-center gap-3 flex-wrap">
                    {RESULTS.map(x => (
                        <button key={x.year} onClick={() => setYear(x.year)}
                            className={`px-6 py-2 rounded-full transition ${year === x.year ? 'bg-brand-500' : 'glass hover:bg-white/10'}`}>{x.year}</button>
                    ))}
                </div>
                <motion.div key={year} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
                    <div className="grid grid-cols-3 gap-4 text-center">
                        {[[r.total, 'සිසුන් ගණන'], [r.passRate + '%', 'සමත්වීම'], [r.aCount, 'A සාමාර්ථ']].map(([v, l]) => (
                            <div key={l} className="glass rounded-3xl p-6">
                                <p className="text-3xl md:text-5xl font-extrabold gradient-text">{v}</p>
                                <p className="text-white/60 mt-1 text-sm">{l}</p>
                            </div>
                        ))}
                    </div>
                    <h3 className="mt-10 mb-4 text-xl font-bold">🏆 විශිෂ්ට ප්‍රතිඵල ලැබූ සිසුන්</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                        {r.toppers.map((n, i) => (
                            <motion.div key={n} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                                className="glass rounded-2xl p-4 flex items-center gap-4">
                                <span className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-pink-500 flex items-center justify-center font-bold text-black">{i + 1}</span>
                                <span>{n}</span><span className="ml-auto text-gold font-bold">A</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </main>
    )
}