import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section>
      <h1 className="font-display text-5xl font-extrabold">Página não encontrada</h1>
      <p className="mt-4">O endereço que você abriu não existe neste portfólio.</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-cobalt px-6 py-3 font-medium text-white">Voltar ao início</Link>
    </section>
  )
}
