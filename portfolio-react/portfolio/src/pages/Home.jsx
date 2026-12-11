import { Link } from 'react-router-dom'
import { PROFILE, STACK } from '../config.js'



export default function Home() {
  return (
    <section className="grid items-end gap-10 md:grid-cols-[1.4fr_1fr]">
      <div>
        <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
          Interfaces que respondem a quem usa.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed">
          Sou {PROFILE.name}, {PROFILE.age} anos, {PROFILE.role.toLowerCase()}. Estudo {PROFILE.course} na {PROFILE.school} e já participei de projetos reais, do site ao sistema de automação.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/projetos" className="rounded-full bg-cobalt px-6 py-3 font-medium text-white transition-colors hover:bg-ink">
            Ver projetos
          </Link>
          <Link to="/sobre" className="rounded-full border-2 border-ink px-6 py-3 font-medium transition-colors hover:bg-ink hover:text-paper">
            Sobre mim
          </Link>
        </div>
      </div>
      <aside className="rounded-3xl bg-ink p-6 text-paper">
        <h2 className="font-display text-xl font-extrabold">Tecnologias que uso</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {STACK.map((s) => (
            <li key={s} className="rounded-full bg-sun px-3 py-1 text-sm font-semibold text-ink">{s}</li>
          ))}
        </ul>
      </aside>
    </section>
  )
}
