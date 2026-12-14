import { useState, useEffect } from 'react'
import { Menu, X, Globe } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'

function PeekingMascot() {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-[22px] left-1/2 pointer-events-none mascot-bob z-20"
    >
      <svg width="26" height="22" viewBox="0 0 26 22" fill="none">
        {/* Cute floating white ghost/bot peeking over the active pill */}
        <path
          d="M4 18C4 10.268 7.582 4 13 4C18.418 4 22 10.268 22 18L19 16.5L16 18.5L13 16.5L10 18.5L7 16.5L4 18Z"
          fill="#FFFDFC"
          stroke="#0E0B09"
          strokeWidth="1.2"
        />
        <ellipse cx="10.2" cy="11.2" rx="1.3" ry="1.7" fill="#0E0B09" className="mascot-blink" />
        <ellipse cx="15.8" cy="11.2" rx="1.3" ry="1.7" fill="#0E0B09" className="mascot-blink" />
        <circle cx="8" cy="13.5" r="0.9" fill="#7DD3FC" opacity="0.7" />
        <circle cx="18" cy="13.5" r="0.9" fill="#7DD3FC" opacity="0.7" />
      </svg>
    </span>
  )
}

export default function Navbar() {
  const { lang, setLang } = useLanguage()
  const t = getTranslations(lang).nav

  const navLinks = [
    { label: t.home, href: '#home' },
    { label: t.about, href: '#about' },
    { label: t.experience, href: '#experience' },
    { label: t.projects, href: '#projects' },
    { label: t.certificates, href: '#certificates' },
    { label: t.contact, href: '#contact' },
  ]

  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      const sections = ['home', 'about', 'experience', 'projects', 'certificates', 'contact']
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 140) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div className="container-max flex justify-center">
          {/* Desktop Floating Glass Pill */}
          <nav
            aria-label="Primary navigation"
            className={`pointer-events-auto hidden md:flex items-center gap-1 rounded-full px-2.5 py-1.5 border transition-all duration-300 ${
              scrolled
                ? 'bg-[#120E0C]/88 backdrop-blur-xl border-white/15 shadow-2xl shadow-black/60'
                : 'bg-[#120E0C]/72 backdrop-blur-lg border-white/15 shadow-xl shadow-black/40'
            }`}
          >
            {/* Brand */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('#home')
              }}
              className="px-3.5 py-1.5 font-display font-black text-sm tracking-widest text-cream-50 hover:text-sky-300 transition-colors"
              aria-label="ARIEFF — Home"
            >
              ARIEFF
            </a>

            <span className="h-4 w-px bg-white/15 mx-1" aria-hidden="true" />

            {/* Nav Items with Peeking Mascot on Active */}
            <div className="flex items-center gap-0.5">
              {navLinks.map((link) => {
                const id = link.href.replace('#', '')
                const isActive = activeSection === id
                return (
                  <a
                    key={id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.href)
                    }}
                    className={`relative px-3.5 py-1.5 text-xs lg:text-sm font-medium rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-sky-500 to-cyan-400 text-[#0B0908] font-semibold shadow-[0_0_18px_rgba(56,189,248,0.45)]'
                        : 'text-cream-200/80 hover:text-cream-50 hover:bg-white/10'
                    }`}
                  >
                    {isActive && <PeekingMascot />}
                    {link.label}
                  </a>
                )
              })}
            </div>

            <span className="h-4 w-px bg-white/15 mx-1" aria-hidden="true" />

            {/* Language Switcher [ ID | EN ] */}
            <div
              className="inline-flex items-center p-0.5 rounded-full bg-white/[0.08] border border-white/15"
              role="group"
              aria-label="Language switcher"
            >
              <Globe size={12} className="text-cream-200/80 ml-2 mr-1" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`px-2 py-1 rounded-full text-[11px] font-mono font-semibold transition-all duration-200 cursor-pointer ${
                  lang === 'id'
                    ? 'bg-cream-50 text-brown-900 shadow-xs'
                    : 'text-cream-200/80 hover:text-cream-50'
                }`}
                aria-pressed={lang === 'id'}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-full text-[11px] font-mono font-semibold transition-all duration-200 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-cream-50 text-brown-900 shadow-xs'
                    : 'text-cream-200/80 hover:text-cream-50'
                }`}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>
          </nav>

          {/* Mobile Floating Top Bar Pill */}
          <nav
            aria-label="Mobile navigation"
            className="pointer-events-auto flex md:hidden items-center justify-between w-full rounded-full px-4 py-2 bg-[#120E0C]/85 backdrop-blur-xl border border-white/15 shadow-xl shadow-black/50"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('#home')
              }}
              className="font-display font-black text-base tracking-widest text-cream-50"
              aria-label="ARIEFF — Home"
            >
              ARIEFF
            </a>

            <div className="flex items-center gap-2">
              <div
                className="inline-flex items-center p-0.5 rounded-full bg-white/10 border border-white/15"
                role="group"
                aria-label="Language switcher"
              >
                <button
                  type="button"
                  onClick={() => setLang('id')}
                  className={`px-2 py-1 rounded-full text-[11px] font-mono font-semibold transition-all ${
                    lang === 'id' ? 'bg-cream-50 text-brown-900' : 'text-cream-200/80'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2 py-1 rounded-full text-[11px] font-mono font-semibold transition-all ${
                    lang === 'en' ? 'bg-cream-50 text-brown-900' : 'text-cream-200/80'
                  }`}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="p-1.5 rounded-full text-cream-100 hover:bg-white/10 transition-colors"
                aria-label={isOpen ? t.closeMenu : t.openMenu}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#120E0C]/95 backdrop-blur-xl"
          onClick={() => setIsOpen(false)}
        />

        <div
          className={`absolute top-20 left-4 right-4 p-5 rounded-3xl bg-[#181310] border border-white/15 shadow-2xl transition-all duration-300 ${
            isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link, i) => {
              const id = link.href.replace('#', '')
              const isActive = activeSection === id
              return (
                <a
                  key={id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  style={{ transitionDelay: isOpen ? `${i * 40}ms` : '0ms' }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-base font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-sky-500 to-cyan-400 text-[#0B0908] font-semibold'
                      : 'text-cream-200/85 hover:text-cream-50 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-white/10 flex gap-4 px-2">
            <a
              href="https://github.com/LionellArieff"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream-200/80 hover:text-cream-50 transition-colors text-sm link-underline"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/arief-dwi-firmansyah-680759437?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream-200/80 hover:text-cream-50 transition-colors text-sm link-underline"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
