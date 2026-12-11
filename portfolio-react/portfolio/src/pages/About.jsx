import { PROFILE, STACK } from '../config.js'

export default function About() {
  return (
    <section className="max-w-2xl">
      <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Sobre</h1>
      <p className="mt-6 text-lg leading-relaxed">
        Sou {PROFILE.name}, tenho {PROFILE.age} anos e estou nos primeiros períodos de {PROFILE.course} na {PROFILE.school}.
        Aprendo programando: já atuei em projetos para empresas e continuo evoluindo a cada entrega.
      </p>
      <h2 className="mt-8 font-display text-2xl font-extrabold">Tecnologias</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {STACK.map((s) => (
          <li key={s} className="rounded-full bg-sun px-3 py-1 text-sm font-semibold">{s}</li>
        ))}
      </ul>
      <h2 className="mt-8 font-display text-2xl font-extrabold">Contato</h2>
      <ul className="mt-3 space-y-1 text-lg">
        <li>E-mail: <a className="text-cobalt underline underline-offset-4" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
        <li>Telefone: {PROFILE.phone}</li>
        <li>LinkedIn: <a className="text-cobalt underline underline-offset-4" href={PROFILE.linkedin}>{PROFILE.linkedin.replace('https://www.', '')}</a></li>
        <li>Cidade: {PROFILE.city}</li>
      </ul>
    </section>
  )
}
