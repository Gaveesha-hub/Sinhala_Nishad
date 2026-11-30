import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function Counter({ to, suffix = '' }) {
    const ref = useRef(null); const inView = useInView(ref, { once: true }); const [n, setN] = useState(0)
    useEffect(() => {
        if (!inView) return
        let c = 0; const step = Math.max(1, Math.ceil(to / 60))
        const t = setInterval(() => { c += step; if (c >= to) { c = to; clearInterval(t) } setN(c) }, 25)
        return () => clearInterval(t)
    }, [inView, to])
    return <span ref={ref}>{n}{suffix}</span>
}

export function Stats() {
    const data = [[500, '+', 'සිසුන්'], [10, '+', 'වසර අත්දැකීම'], [6, '', 'ශ්‍රේණි'], [95, '%', 'සමත්වීම']]
    return (
        <section className="max-w-6xl mx-auto px-5 -mt-10 relative z-10">
            <div className="glass rounded-3xl grid grid-cols-2 md:grid-cols-4 gap-6 p-8 text-center">
                {data.map(([n, s, l]) => (
                    <div key={l}><div className="text-4xl font-extrabold gradient-text"><Counter to={n} suffix={s} /></div>
                        <p className="text-white/60 mt-1">{l}</p></div>
                ))}
            </div>
        </section>
    )
}

const feats = [
    ['💻', 'Online පන්ති', 'Zoom හරහා ලංකාවේ ඕනෑම තැනක සිට සහභාගී වන්න. පටිගත කළ පාඩම් ද ලැබේ.'],
    ['🏫', 'භෞතික පන්ති', 'පන්ති කාමරයේ සජීවීව ඉගෙනීමේ අත්දැකීම, කුඩා කණ්ඩායම්.'],
    ['📝', 'සටහන් හා පත්‍ර', 'සම්පූර්ණ සටහන්, පසුගිය විභාග ප්‍රශ්න හා සතිපතා පරීක්ෂණ.'],
    ['🎯', 'පුද්ගලික අවධානය', 'සෑම සිසුවෙකුගේම දුර්වලතා හඳුනාගෙන සවිබල ගන්වමු.'],
    ['🏆', 'සා.පෙළ සූදානම', 'ව්‍යාකරණ, රචනා, සාහිත්‍ය — සියල්ලම ක්‍රමවත්ව.'],
    ['👨‍👩‍👧', 'දෙමාපිය වාර්තා', 'ප්‍රගතිය පිළිබඳව නිතිපතා දෙමාපියන්ට දැනුම් දීම.'],
]

export function Features() {
    return (
        <section id="features" className="max-w-6xl mx-auto px-5 py-28">
            <h2 className="text-3xl md:text-5xl font-extrabold text-center">ඇයි <span className="gradient-text animate-shine">අපේ පන්තිය?</span></h2>
            <div className="mt-14 grid md:grid-cols-3 gap-6">
                {feats.map(([i, t, d], k) => (
                    <motion.div key={t} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        transition={{ delay: k * 0.1 }} whileHover={{ y: -10, rotate: -1 }}
                        className="glass rounded-3xl p-7 hover:border-brand-500/60 transition">
                        <div className="text-5xl mb-4">{i}</div>
                        <h3 className="text-xl font-bold mb-2">{t}</h3>
                        <p className="text-white/60 text-sm leading-relaxed">{d}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}