import { useState, useEffect } from 'react'
import { Menu, X, Globe } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'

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
          if (rect.top <= 120) {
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
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#120E0C]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30'
            : 'bg-transparent'
        }`}
      >
        <div className="container-max section-padding">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('#home')
              }}
              className="relative group"
              aria-label="ARIEFF — Home"
            >
              <span className="font-display font-black text-xl tracking-widest text-cream-50 group-hover:text-brown-200 transition-colors duration-300">
                ARIEFF
              </span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cream-50 to-sky-300 group-hover:w-full transition-all duration-300 rounded-full" />
            </a>

            {/* Desktop nav + Language Switcher */}
            <div className="hidden md:flex items-center gap-1">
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
                    className={`relative px-3.5 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
                      isActive
                        ? 'text-cream-50 font-semibold'
                        : 'text-cream-200/75 hover:text-cream-50 hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-brown-200 rounded-full" />
                    )}
                  </a>
                )
              })}

              {/* Language Switcher [ ID | EN ] */}
              <div
                className="ml-3 inline-flex items-center p-1 rounded-xl bg-white/10 border border-white/15"
                role="group"
                aria-label="Language switcher"
              >
                <Globe size={13} className="text-cream-200/80 ml-1.5 mr-1" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setLang('id')}
                  className={`px-2 py-1 rounded-lg text-xs font-mono font-semibold transition-all duration-200 ${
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
                  className={`px-2 py-1 rounded-lg text-xs font-mono font-semibold transition-all duration-200 ${
                    lang === 'en'
                      ? 'bg-cream-50 text-brown-900 shadow-xs'
                      : 'text-cream-200/80 hover:text-cream-50'
                  }`}
                  aria-pressed={lang === 'en'}
                >
                  EN
                </button>
              </div>
            </div>

            {/* Mobile right controls: Lang + Menu */}
            <div className="flex md:hidden items-center gap-2">
              <div
                className="inline-flex items-center p-0.5 rounded-lg bg-white/10 border border-white/15"
                role="group"
                aria-label="Language switcher"
              >
                <button
                  type="button"
                  onClick={() => setLang('id')}
                  className={`px-2 py-1 rounded-md text-xs font-mono font-semibold transition-all ${
                    lang === 'id' ? 'bg-cream-50 text-brown-900' : 'text-cream-200/80'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2 py-1 rounded-md text-xs font-mono font-semibold transition-all ${
                    lang === 'en' ? 'bg-cream-50 text-brown-900' : 'text-cream-200/80'
                  }`}
                >
                  EN
                </button>
              </div>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-cream-100 hover:bg-white/10 transition-colors"
                aria-label={isOpen ? t.closeMenu : t.openMenu}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#14100D]/95 backdrop-blur-xl"
          onClick={() => setIsOpen(false)}
        />

        <div
          className={`absolute top-16 left-0 right-0 p-6 transition-all duration-300 ${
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
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-cream-50 bg-white/10 border border-white/15'
                      : 'text-cream-200/80 hover:text-cream-50 hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-300 flex-shrink-0" />
                  )}
                  {link.label}
                </a>
              )
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-white/10 flex gap-4">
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
