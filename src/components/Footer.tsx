import { Github, Linkedin, Instagram, Heart } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'

const socialLinks = [
  { href: 'https://github.com/LionellArieff', icon: Github, label: 'GitHub' },
  {
    href: 'https://www.linkedin.com/in/arief-dwi-firmansyah-680759437?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    icon: Linkedin,
    label: 'LinkedIn',
  },
  { href: 'https://www.instagram.com/ariefdwifirmansyah__', icon: Instagram, label: 'Instagram' },
]

export default function Footer() {
  const { lang } = useLanguage()
  const navT = getTranslations(lang).nav
  const t = getTranslations(lang).footer
  const currentYear = new Date().getFullYear()

  const navLinks = [
    { label: navT.home, href: '#home' },
    { label: navT.about, href: '#about' },
    { label: navT.experience, href: '#experience' },
    { label: navT.projects, href: '#projects' },
    { label: navT.certificates, href: '#certificates' },
    { label: navT.contact, href: '#contact' },
  ]

  const handleNavClick = (href: string) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/10 bg-[#0A0806]">
      <div className="container-max section-padding py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          <div>
            <span className="font-display font-black text-xl tracking-widest text-cream-50 block mb-3">
              ARIEFF
            </span>
            <p className="text-cream-200/65 text-sm leading-relaxed max-w-xs">{t.tagline}</p>
          </div>

          <div>
            <p className="text-brown-200/80 text-xs font-mono uppercase tracking-wider mb-4">
              {t.navigate}
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.href)
                    }}
                    className="text-cream-200/65 text-sm hover:text-cream-50 transition-colors link-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-brown-200/80 text-xs font-mono uppercase tracking-wider mb-4">
              {t.connect}
            </p>
            <div className="flex flex-col gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-cream-200/65 text-sm hover:text-cream-50 transition-colors group"
                >
                  <Icon size={15} className="group-hover:text-sky-300 transition-colors" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream-200/50 text-xs font-mono">
            &copy; {currentYear} Arief Dwi Firmansyah. {t.rights}
          </p>
          <p className="text-cream-200/50 text-xs flex items-center gap-1.5">
            {t.builtWith} <Heart size={11} className="text-sky-300" /> {t.using}
          </p>
        </div>
      </div>
    </footer>
  )
}
