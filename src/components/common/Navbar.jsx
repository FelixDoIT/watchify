import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../../constants'

const Navbar = () => {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const navLinkBase = 'text-sm font-semibold text-slate-300 transition-colors hover:text-white'

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-300/20 bg-slate-950/80 px-4 py-4 backdrop-blur-xl sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" aria-label="Watchify home" className="text-2xl font-bold tracking-tight text-white drop-shadow-[0_0_14px_rgba(45,212,191,0.35)] sm:text-[1.65rem]">
          Watchify
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `${navLinkBase} ${
                  isActive
                    ? 'text-teal-300'
                    : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-xl text-slate-300 transition-colors hover:text-white"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 px-2">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-300/20 bg-slate-900/90 p-3">
            {NAV_LINKS.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `${navLinkBase} ${
                    isActive
                      ? 'text-teal-300'
                      : ''
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar