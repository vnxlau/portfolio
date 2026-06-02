import { useEffect, useMemo, useState } from 'react'
import './App.css'

const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Contact']

const skills = [
  'Java / Spring',
  'TypeScript',
  'React',
  'Cloud: Azure, GKE',
  'Kafka & Event-Driven',
  'PostgreSQL, MongoDB',
  'Kubernetes / Helm',
  'GitLab CI/CD',
  'Microservices',
  'Team Leadership',
  'Agile / Scrumban',
]

type GithubRepo = {
  description: string | null
  fork: boolean
  homepage: string | null
  html_url: string
  id: number
  language: string | null
  name: string
  pushed_at: string
  stargazers_count: number
}

const envGithubUsername =
  typeof import.meta.env.VITE_GITHUB_USERNAME === 'string'
    ? import.meta.env.VITE_GITHUB_USERNAME.trim()
    : ''
const githubUsername = envGithubUsername || 'vnxlau'
const githubProfileUrl = `https://github.com/${githubUsername}`

const experience = [
  {
    role: 'Engineering Manager',
    company: 'LaRedoute, Leiria',
    dates: '2022 – Present',
    summary:
      'Lead Order team (4 engineers) delivering product-focused enhancements for core e-commerce operations. Led OMS modernization migrating 10M+ objects from MongoDB to PostgreSQL with zero data loss, building AI-assisted validation tools that enabled 100% data validation — a company first. Managed 2 teams (~10 people) through Azure/AKS migration, standardizing infrastructure and CI/CD practices. Promoted internal engineer to EM role through coaching. Transformed Engineering Logistics from no task management to Scrumban workflow.',
  },
  {
    role: 'Tech Lead / Tech PM',
    company: 'LaRedoute, Leiria',
    dates: '2019 – 2022',
    summary:
      'Led TMS (Transport Management System) greenfield project from architecture to multi-country rollout. Built cloud-native system with 5–8 developers using GKE, Kafka, and Spring microservices. Delivered Spain go-live in 9 months with progressive rollout through 2021. Established architecture that became the company blueprint for all subsequent system builds. Maintained full team capacity through COVID-19 when others faced reductions.',
  },
  {
    role: 'Software Developer',
    company: 'La Redoute / KCS iT, Leiria',
    dates: '2017 – 2019',
    summary:
      'Started as IT consultant, converted to permanent hire. Modernized legacy systems (COBOL, AS400) to Java/Spring stack. Developed backend services for e-commerce platform using Spring Framework and PostgreSQL. Participated in solution design, development, and production follow-up.',
  },
  {
    role: 'Software Developer',
    company: 'La Redoute / KCS iT, Leiria',
    dates: '2013 – 2017',
    summary:
      'Progressed from intern to team lead managing 5 developers over 4 years. Built web applications using C#/.NET, ASP.Net MVC, and MS SQL Server. Led a 5-person team with responsibilities in stakeholder management and product delivery.',
  },
]

function App() {
  const [repos, setRepos] = useState<GithubRepo[]>([])
  const [isLoadingRepos, setIsLoadingRepos] = useState(true)
  const [repoError, setRepoError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadPublicRepos() {
      setIsLoadingRepos(true)
      setRepoError('')

      try {
        const response = await fetch(
          `https://api.github.com/users/${githubUsername}/repos?sort=updated&direction=desc&per_page=18&type=owner`,
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error(`GitHub request failed: ${response.status}`)
        }

        const data = (await response.json()) as GithubRepo[]
        const ownPublicRepos = data.filter((repo) => !repo.fork)
        setRepos(ownPublicRepos)
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return
        }
        setRepoError('Could not load GitHub projects right now.')
      } finally {
        setIsLoadingRepos(false)
      }
    }

    void loadPublicRepos()

    return () => {
      controller.abort()
    }
  }, [])

  const visibleRepos = useMemo(() => repos.slice(0, 6), [repos])

  return (
    <div className="min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.22),transparent_35%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.18),transparent_35%),linear-gradient(180deg,#020617_0%,#0f172a_100%)]" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a className="text-sm font-semibold tracking-[0.28em] text-cyan-300" href="#home">
            GV
          </a>
          <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            {navItems.map((item) => (
              <a
                className="transition hover:text-cyan-300"
                href={`#${item.toLowerCase()}`}
                key={item}
              >
                {item}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main>
        <section
          className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.08fr_0.92fr]"
          id="home"
        >
          <div>
            <p className="mb-5 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
              goncalovenceslau.pt
            </p>
            <h1 className="max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">
              Goncalo Venceslau
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-300">
              A personal internet face for software, automation, AI-assisted workflows,
              and practical projects built with care.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                className="rounded-full bg-cyan-300 px-6 py-3 text-center font-semibold text-slate-950 transition hover:bg-cyan-200"
                href="#projects"
              >
                View projects
              </a>
              <a
                className="rounded-full border border-white/15 px-6 py-3 text-center font-semibold text-white transition hover:border-cyan-300/70 hover:text-cyan-200"
                href="mailto:hello@goncalovenceslau.pt"
              >
                Contact me
              </a>
              <a
                className="rounded-full border border-cyan-300/30 px-6 py-3 text-center font-semibold text-cyan-200 transition hover:border-cyan-300/80 hover:text-cyan-100"
                download
                href="/cv.pdf"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 to-fuchsia-500/20 blur-2xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 shadow-2xl shadow-cyan-950/30">
              <div className="flex aspect-square items-center justify-center rounded-[1.5rem] border border-white/10 bg-slate-900/80 text-center">
                <div>
                  <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 to-fuchsia-400 text-4xl font-black text-slate-950">
                    GV
                  </div>
                  <p className="text-lg font-semibold text-white">Builder. Automator. Explorer.</p>
                  <p className="mt-2 text-sm text-slate-400">Photo or avatar placeholder</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Section id="about" kicker="About" title="A clear home for who I am and what I build.">
          <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <p className="text-lg leading-8 text-slate-300">
                I use technology to turn messy ideas into useful systems. This site is a
                starting point for my public work: software experiments, automation projects,
                AI-assisted workflows, and notes from things I am learning.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {['Software', 'Automation', 'AI workflows'].map((item) => (
                <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5" key={item}>
                  <p className="text-sm text-slate-400">Focus</p>
                  <p className="mt-2 font-semibold text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="skills" kicker="Skills" title="Modern tools for building fast, useful things.">
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100"
                key={skill}
              >
                {skill}
              </span>
            ))}
          </div>
        </Section>

        <Section id="projects" kicker="Projects" title="Public GitHub projects, always up to date.">
          <div className="grid gap-6 md:grid-cols-3">
            {isLoadingRepos &&
              Array.from({ length: 3 }, (_, index) => (
                <article
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
                  key={`project-skeleton-${index}`}
                >
                  <div className="h-6 w-2/3 animate-pulse rounded bg-slate-700/70" />
                  <div className="mt-4 h-4 w-full animate-pulse rounded bg-slate-800/70" />
                  <div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-slate-800/70" />
                </article>
              ))}

            {!isLoadingRepos && repoError && (
              <article className="rounded-3xl border border-rose-300/30 bg-rose-400/10 p-6 md:col-span-3">
                <h3 className="text-xl font-bold text-white">GitHub unavailable</h3>
                <p className="mt-4 leading-7 text-rose-100">{repoError}</p>
                <a
                  className="mt-5 inline-flex rounded-full border border-rose-200/40 px-4 py-2 text-sm font-semibold text-rose-100 transition hover:bg-rose-200/10"
                  href={githubProfileUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Visit GitHub profile
                </a>
              </article>
            )}

            {!isLoadingRepos && !repoError && visibleRepos.length === 0 && (
              <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:col-span-3">
                <h3 className="text-xl font-bold text-white">No public repositories yet</h3>
                <p className="mt-4 leading-7 text-slate-300">
                  Public repositories from this GitHub account will appear here automatically.
                </p>
              </article>
            )}

            {!isLoadingRepos &&
              !repoError &&
              visibleRepos.map((repo) => (
                <article
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-cyan-300/40"
                  key={repo.id}
                >
                  <h3 className="text-xl font-bold text-white">{repo.name}</h3>
                  <p className="mt-4 min-h-28 leading-7 text-slate-300">
                    {repo.description || 'No description provided yet.'}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {repo.language && (
                      <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                        {repo.language}
                      </span>
                    )}
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                      ⭐ {repo.stargazers_count}
                    </span>
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                      Updated {formatRepoDate(repo.pushed_at)}
                    </span>
                  </div>
                  <a
                    className="mt-5 inline-flex rounded-full border border-cyan-300/30 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300/80 hover:text-cyan-100"
                    href={repo.homepage || repo.html_url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Open project
                  </a>
                </article>
              ))}
          </div>

          {!isLoadingRepos && !repoError && repos.length > visibleRepos.length && (
            <div className="mt-8">
              <a
                className="inline-flex rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-300/70 hover:text-cyan-100"
                href={`${githubProfileUrl}?tab=repositories`}
                rel="noreferrer"
                target="_blank"
              >
                See all public repositories
              </a>
            </div>
          )}
        </Section>

        <Section id="experience" kicker="Experience" title="13 years building software. 7+ years leading teams.">
          <div className="space-y-5">
            {experience.map((item) => (
              <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-6" key={item.role}>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.role}</h3>
                    <p className="text-cyan-200">{item.company}</p>
                  </div>
                  <p className="text-sm text-slate-400">{item.dates}</p>
                </div>
                <p className="mt-4 leading-7 text-slate-300">{item.summary}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" kicker="Contact" title="Make it easy for people to reach you.">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-fuchsia-500/10 p-8">
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              This contact area is ready for your preferred links. For now, it points to the
              professional email address for the domain.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                className="rounded-full bg-white px-6 py-3 text-center font-semibold text-slate-950 transition hover:bg-cyan-100"
                href="mailto:hello@goncalovenceslau.pt"
              >
                hello@goncalovenceslau.pt
              </a>
              <a
                className="rounded-full border border-white/15 px-6 py-3 text-center font-semibold text-white transition hover:border-cyan-300/70"
                href={githubProfileUrl}
                rel="noreferrer"
                target="_blank"
              >
                GitHub
              </a>
              <a
                className="rounded-full border border-white/15 px-6 py-3 text-center font-semibold text-white transition hover:border-cyan-300/70"
                href="https://www.linkedin.com/"
                rel="noreferrer"
                target="_blank"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 Goncalo Venceslau. Built with React, Vite, TypeScript, and Tailwind CSS.
      </footer>
    </div>
  )
}

type SectionProps = {
  children: React.ReactNode
  id: string
  kicker: string
  title: string
}

function formatRepoDate(dateString: string) {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) {
    return 'recently'
  }
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(date)
}

function Section({ children, id, kicker, title }: SectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20" id={id}>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        {kicker}
      </p>
      <h2 className="mb-10 max-w-3xl text-3xl font-black tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default App
