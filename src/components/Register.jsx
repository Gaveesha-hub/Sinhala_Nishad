import { useState } from 'react'
import { motion } from 'framer-motion'
import { WHATSAPP } from '../config'

export default function Register() {
    const [f, setF] = useState({ name: '', phone: '', grade: 6, mode: 'Online' })
    const set = e => setF({ ...f, [e.target.name]: e.target.value })

    // Opens WhatsApp with the form details pre-filled
    const submit = e => {
        e.preventDefault()
        const msg = `ආයුබෝවන් සර්, පන්තියට ලියාපදිංචි වීමට කැමතියි.%0Aනම: ${f.name}%0Aදුරකථන: ${f.phone}%0Aශ්‍රේණිය: ${f.grade}%0Aක්‍රමය: ${f.mode}`
        window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, '_blank')
    }
    const input = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-500 transition'

    return (
        <section id="register" className="max-w-2xl mx-auto px-5 py-24">
            <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-3xl p-8 md:p-12">
                <h2 className="text-3xl md:text-4xl font-extrabold text-center">දැන්ම <span className="gradient-text animate-shine">ලියාපදිංචි වන්න</span></h2>
                <form onSubmit={submit} className="mt-8 space-y-4">
                    <input className={input} name="name" value={f.name} onChange={set} placeholder="සිසුවාගේ නම" required />
                    <input className={input} name="phone" value={f.phone} onChange={set} placeholder="දුරකථන අංකය" required />
                    <div className="grid grid-cols-2 gap-4">
                        <select className={input} name="grade" value={f.grade} onChange={set}>
                            {[6, 7, 8, 9, 10, 11].map(g => <option key={g} value={g} className="text-black">{g} ශ්‍රේණිය</option>)}
                        </select>
                        <select className={input} name="mode" value={f.mode} onChange={set}>
                            <option className="text-black">Online</option>
                            <option className="text-black">Physical</option>
                        </select>
                    </div>
                    <motion.button whileTap={{ scale: 0.97 }}
                        className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-brand-500 to-pink-500 hover:opacity-90 transition">
                        WhatsApp හරහා ලියාපදිංචි වන්න 💬
                    </motion.button>
                </form>
            </motion.div>
        </section>
    )
}