import { useEffect, useMemo, useState } from 'react'
import { PROFILE, EXPERIENCES } from '../config.js'

const API = `https://api.github.com/users/${PROFILE.githubUser}/repos?sort=updated&per_page=100`

export default function Projects() {
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('loading') // loading | ok | error
  const [query, setQuery] = useState('')
  const [lang, setLang] = useState('todas')

  useEffect(() => {
    const controller = new AbortController()
    fetch(API, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setRepos(data.filter((r) => !r.fork))
        setStatus('ok')
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error')
      })
    return () => controller.abort()
  }, [])

  const languages = useMemo(
    () => ['todas', ...new Set(repos.map((r) => r.language).filter(Boolean))],
    [repos],
  )

  const visible = repos.filter(
    (r) =>
      (lang === 'todas' || r.language === lang) &&
      `${r.name} ${r.description ?? ''}`.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <section>
      <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Projetos</h1>
      <p className="mt-3 max-w-xl">Projetos em que atuei e meus repositórios públicos.</p>

      <h2 className="mt-10 font-display text-2xl font-extrabold">Experiências em projetos</h2>
      <ul className="mt-4 grid gap-5 sm:grid-cols-2">
        {EXPERIENCES.map((e) => (
          <li key={e.company} className="rounded-2xl bg-ink p-5 text-paper">
            <p className="text-sm font-semibold text-sun">{e.company}{e.current ? ' · em andamento' : ''}</p>
            <h3 className="mt-1 font-display text-xl font-extrabold">{e.title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{e.text}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 font-display text-2xl font-extrabold">Repositórios no GitHub</h2>
      <p className="mt-2 max-w-xl">Carregados em tempo real da API do GitHub.</p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Buscar projeto</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome ou descrição"
            className="w-full rounded-xl border-2 border-mist bg-white px-4 py-3"
          />
        </label>
        <label>
          <span className="sr-only">Filtrar por linguagem</span>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="w-full rounded-xl border-2 border-mist bg-white px-4 py-3 sm:w-auto"
          >
            {languages.map((l) => <option key={l} value={l}>{l === 'todas' ? 'Todas as linguagens' : l}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-8" aria-live="polite">
        {status === 'loading' && <p>Carregando projetos…</p>}
        {status === 'error' && (
          <p role="alert" className="rounded-xl bg-white p-4">
            Não foi possível carregar os projetos. Confira o usuário em <code>src/config.js</code> e tente de novo em instantes.
          </p>
        )}
        {status === 'ok' && visible.length === 0 && <p>Nenhum projeto encontrado para esse filtro.</p>}
      </div>

      <ul className="mt-2 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((r) => (
          <li key={r.id} className="flex flex-col rounded-2xl border-2 border-mist bg-white p-5">
            <h2 className="font-display text-xl font-extrabold break-words">{r.name}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed">{r.description ?? 'Sem descrição.'}</p>
            <p className="mt-4 text-sm font-semibold">
              {r.language ?? 'N/D'} · ★ {r.stargazers_count}
            </p>
            <div className="mt-4 flex gap-4 text-sm font-medium">
              <a className="text-cobalt underline underline-offset-4" href={r.html_url} target="_blank" rel="noreferrer">Código</a>
              {r.homepage && (
                <a className="text-cobalt underline underline-offset-4" href={r.homepage} target="_blank" rel="noreferrer">Demo</a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
