import { createContext, useContext, useState } from 'react'
import { checkLogin, getSession, saveSession, clearSession } from '../lib/store'

const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }) {
    const [session, setSession] = useState(getSession())
    const signIn = (username, password, role, view) => {
        const u = checkLogin(username, password, role)
        if (!u) return false
        const s = { username: u.username, name: u.name, role: u.role, grade: u.grade, view }
        saveSession(s); setSession(s); return true
    }
    const signOut = () => { clearSession(); setSession(null) }
    return <Ctx.Provider value={{ session, signIn, signOut }}>{children}</Ctx.Provider>
}