import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { CONTACT, WHATSAPP } from '../config'

export default function Contact() {
    const [f, setF] = useState({ name: '', msg: '' })
    const send = e => {
        e.preventDefault()
        window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`${f.msg}\n- ${f.name}`)}`, '_blank')
    }
    const input = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-500 transition'
    const info = [['📞', 'දුරකථන', CONTACT.phone], ['✉️', 'Email', CONTACT.email], ['📍', 'ලිපිනය', CONTACT.address], ['🕐', 'වේලාව', CONTACT.hours]]
    return (
        <main>
            <PageHeader title="අප" accent="අමතන්න" sub="ඔබගේ ප්‍රශ්න අපෙන් අසන්න" />
            <div className="max-w-5xl mx-auto px-5 pb-24 grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    {info.map(([i, t, v]) => (
                        <div key={t} className="glass rounded-2xl p-5 flex gap-4 items-center hover:border-brand-500/60 transition">
                            <span className="text-3xl">{i}</span>
                            <div><p className="text-white/50 text-sm">{t}</p><p className="font-semibold">{v}</p></div>
                        </div>
                    ))}
                </div>
                <form onSubmit={send} className="glass rounded-3xl p-8 space-y-4">
                    <h3 className="text-xl font-bold">පණිවිඩයක් යවන්න</h3>
                    <input className={input} placeholder="ඔබගේ නම" required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
                    <textarea className={input} rows="5" placeholder="පණිවිඩය" required value={f.msg} onChange={e => setF({ ...f, msg: e.target.value })} />
                    <button className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-brand-500 to-pink-500 hover:opacity-90 transition">WhatsApp හරහා යවන්න 💬</button>
                </form>
            </div>
        </main>
    )
}