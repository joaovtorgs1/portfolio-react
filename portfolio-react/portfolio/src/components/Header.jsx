import { NavLink, Link } from 'react-router-dom'
import { PROFILE } from '../config.js'

const link = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-ink text-paper' : 'text-ink hover:bg-mist'
  }`

export default function Header() {
  return (
    <header className="border-b border-mist">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <Link to="/" className="font-display text-xl font-extrabold tracking-tight">
          {PROFILE.name}
        </Link>
        <nav aria-label="Principal" className="flex gap-1">
          <NavLink to="/" end className={link}>Início</NavLink>
          <NavLink to="/projetos" className={link}>Projetos</NavLink>
          <NavLink to="/sobre" className={link}>Sobre</NavLink>
        </nav>
      </div>
    </header>
  )
}
