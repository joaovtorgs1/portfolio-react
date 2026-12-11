import { PROFILE } from '../config.js'

export default function Footer() {
  return (
    <footer className="border-t border-mist py-6 text-sm">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 px-5 sm:px-8">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        <p className="flex gap-4">
          <a className="underline underline-offset-4 hover:text-cobalt" href={`https://github.com/${PROFILE.githubUser}`}>GitHub</a>
          <a className="underline underline-offset-4 hover:text-cobalt" href={PROFILE.linkedin}>LinkedIn</a>
          <a className="underline underline-offset-4 hover:text-cobalt" href={`mailto:${PROFILE.email}`}>E-mail</a>
        </p>
      </div>
    </footer>
  )
}
