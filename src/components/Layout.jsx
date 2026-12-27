import { NavLink, Outlet } from 'react-router-dom'
import { CheckIcon } from './Icons.jsx'

const navClass = ({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')

/** Shared page frame: header, page area and footer. */
export default function Layout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container header-inner">
          <NavLink to="/" className="brand" aria-label="TaskFlow home">
            <span className="brand-mark">
              <CheckIcon width={18} height={18} />
            </span>
            <span className="brand-name">TaskFlow</span>
          </NavLink>

          <nav className="main-nav" aria-label="Main">
            <NavLink to="/" end className={navClass}>
              Board
            </NavLink>
            <NavLink to="/about" className={navClass}>
              About
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="container app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <div className="container footer-inner">
          <span>TaskFlow - a React + Vite portfolio project</span>
          <span>Your tasks are saved in this browser</span>
        </div>
      </footer>
    </div>
  )
}
