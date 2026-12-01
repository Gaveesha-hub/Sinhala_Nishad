import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import { Stats, Features } from '../components/Sections'
import Classes from '../components/Classes'

export default function Home() {
    return (
        <>
            <Hero />
            <Stats />
            <Features />
            <Classes />
            <section className="max-w-4xl mx-auto px-5 pb-24">
                <div className="glass rounded-3xl p-10 text-center bg-gradient-to-br from-brand-500/20 to-pink-500/10">
                    <h2 className="text-2xl md:text-4xl font-extrabold">පන්තියට එක්වීමට <span className="gradient-text animate-shine">Student Portal</span> වෙත පිවිසෙන්න</h2>
                    <p className="text-white/60 mt-3">සියලු තොරතුරු සියලු දෙනාටම නොමිලේ බැලිය හැක. පන්තියකට එක්වීමට පමණක් ලොගින් වීම අවශ්‍යයි.</p>
                    <Link to="/login" className="inline-block mt-6 px-8 py-3 rounded-full bg-gradient-to-r from-brand-500 to-pink-500 font-semibold hover:scale-105 transition">🔐 Login</Link>
                </div>
            </section>
        </>
    )
}