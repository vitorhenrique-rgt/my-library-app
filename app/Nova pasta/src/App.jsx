import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import BookSearchPage from './components/BookSearch' // seu componente já existente
import Header from './components/Header'

export default function App() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark'
    } catch {
      return true
    }
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {}
  }, [dark])

  const location = useLocation()
  const hideHeader =
    location.pathname === '/login' || location.pathname === '/register'

  return (
    <>
      {!hideHeader && (
        <Header dark={dark} onToggleTheme={() => setDark((s) => !s)} />
      )}

      {/* pt-16 evita que o conteúdo fique por baixo do header (h-16 no header) */}
      <main className="pt-16">
        <BookSearchPage dark={dark} />
      </main>
    </>
  )
}
