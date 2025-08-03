import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import MousePosition from './app/components/MousePosition'
import { useEffect, useState } from 'react'

export default function App() {
  const [element, setElement] = useState(false)

  useEffect(() => {
    if (typeof document !== 'undefined') {
      setElement(true)
    }
  }, [])

  return (
    <div className="flex justify-center flex-col items-center py-8">
      <h1 className="text-2xl font-bold pb-4">🐭</h1>
      {element && (
        <BrowserRouter>
          <nav className="flex justify-center max-w-sm p-4 pb-8 space-x-4">
            <Link className="underline" to="/">
              Home
            </Link>
            <Link className="underline" to="/about">
              About
            </Link>
          </nav>
          <Routes>
            <Route path="/" element={<MousePosition />} />
            <Route
              path="/about"
              element={<h1>Mouse&apos;unuzu takip edin!</h1>}
            />
          </Routes>
        </BrowserRouter>
      )}
    </div>
  )
}
