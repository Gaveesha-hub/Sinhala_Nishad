import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { useAuth } from './context/Auth'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import Results from './pages/Results'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Portal from './pages/Portal'
import Admin from './pages/Admin'

function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}

// Portal needs login. Admin needs a teacher who chose "Admin Panel" at login.
function Guard({ admin, children }) {
  const { session } = useAuth()
  if (!session) return <Navigate to="/login" replace />
  if (admin && !(session.role === 'teacher' && session.view === 'admin')) return <Navigate to="/portal" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/results" element={<Results />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/portal" element={<Guard><Portal /></Guard>} />
        <Route path="/admin" element={<Guard admin><Admin /></Guard>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}