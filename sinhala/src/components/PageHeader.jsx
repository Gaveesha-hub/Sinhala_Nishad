import { motion } from 'framer-motion'
export default function PageHeader({ title, accent, sub }) {
    return (
        <div className="relative text-center pt-36 pb-12 px-5 overflow-hidden">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-500 rounded-full blur-3xl opacity-25 animate-blob" />
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative text-4xl md:text-6xl font-extrabold">
                {title} <span className="gradient-text animate-shine">{accent}</span>
            </motion.h1>
            {sub && <p className="relative mt-4 text-white/60 max-w-xl mx-auto">{sub}</p>}
        </div>
    )
}