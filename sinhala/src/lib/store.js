// DEMO ONLY: data lives in this browser's localStorage. Replace with a real backend later.
const K = { users: 'nt_users', enr: 'nt_enr', ses: 'nt_session' }
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v))

if (!read(K.users, null)) write(K.users, [
    { username: 'nishad', password: 'admin123', name: 'Nishad Siriwardene', role: 'teacher' },
    { username: 'student1', password: '1234', name: 'Demo Student', role: 'student', grade: 8 },
])

export const getUsers = () => read(K.users, [])
export const addStudent = s => {
    const users = getUsers()
    if (users.some(u => u.username === s.username)) return 'මෙම පරිශීලක නාමය දැනටමත් ඇත'
    write(K.users, [...users, { ...s, role: 'student' }]); return null
}
export const deleteUser = username => {
    write(K.users, getUsers().filter(u => u.username !== username))
    write(K.enr, getEnrollments().filter(e => e.username !== username))
}
export const checkLogin = (username, password, role) =>
    getUsers().find(u => u.username === username && u.password === password && u.role === role) || null

export const getSession = () => read(K.ses, null)
export const saveSession = s => write(K.ses, s)
export const clearSession = () => localStorage.removeItem(K.ses)

export const getEnrollments = () => read(K.enr, [])
export const enroll = (username, classId, mode) => {
    const all = getEnrollments()
    if (all.some(e => e.username === username && e.classId === classId)) return
    write(K.enr, [...all, { username, classId, mode, date: new Date().toLocaleDateString() }])
}
export const leave = (username, classId) =>
    write(K.enr, getEnrollments().filter(e => !(e.username === username && e.classId === classId)))