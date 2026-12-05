import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiFlutter,
  SiDart,
  SiPhp,
  SiLaravel,
  SiPython,
  SiMysql,
  SiPostgresql,
  SiFirebase,
  SiGit,
  SiGithub,
  SiFigma,
  SiDocker,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import type { IconType } from 'react-icons'

export type TechMeta = {
  id: string
  name: string
  Icon: IconType
  color: string
  category: 'frontend' | 'backend' | 'database' | 'tools'
}

export const TECH_REGISTRY: Record<string, TechMeta> = {
  html5: {
    id: 'html5',
    name: 'HTML5',
    Icon: SiHtml5,
    color: '#E34F26',
    category: 'frontend',
  },
  css3: {
    id: 'css3',
    name: 'CSS3',
    Icon: SiCss,
    color: '#38BDF8',
    category: 'frontend',
  },
  javascript: {
    id: 'javascript',
    name: 'JavaScript',
    Icon: SiJavascript,
    color: '#FACC15',
    category: 'frontend',
  },
  typescript: {
    id: 'typescript',
    name: 'TypeScript',
    Icon: SiTypescript,
    color: '#3B82F6',
    category: 'frontend',
  },
  react: {
    id: 'react',
    name: 'React',
    Icon: SiReact,
    color: '#38BDF8',
    category: 'frontend',
  },
  tailwindcss: {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    Icon: SiTailwindcss,
    color: '#22D3EE',
    category: 'frontend',
  },
  flutter: {
    id: 'flutter',
    name: 'Flutter',
    Icon: SiFlutter,
    color: '#45D1FD',
    category: 'frontend',
  },
  dart: {
    id: 'dart',
    name: 'Dart',
    Icon: SiDart,
    color: '#29B6F6',
    category: 'frontend',
  },
  php: {
    id: 'php',
    name: 'PHP',
    Icon: SiPhp,
    color: '#9B9FE0',
    category: 'backend',
  },
  laravel: {
    id: 'laravel',
    name: 'Laravel',
    Icon: SiLaravel,
    color: '#FF4B3E',
    category: 'backend',
  },
  python: {
    id: 'python',
    name: 'Python',
    Icon: SiPython,
    color: '#4B8BBE',
    category: 'backend',
  },
  mysql: {
    id: 'mysql',
    name: 'MySQL',
    Icon: SiMysql,
    color: '#60A5FA',
    category: 'database',
  },
  postgresql: {
    id: 'postgresql',
    name: 'PostgreSQL',
    Icon: SiPostgresql,
    color: '#60A5FA',
    category: 'database',
  },
  firebase: {
    id: 'firebase',
    name: 'Firebase',
    Icon: SiFirebase,
    color: '#FBBF24',
    category: 'database',
  },
  git: {
    id: 'git',
    name: 'Git',
    Icon: SiGit,
    color: '#F05032',
    category: 'tools',
  },
  github: {
    id: 'github',
    name: 'GitHub',
    Icon: SiGithub,
    color: '#F8FAFC',
    category: 'tools',
  },
  figma: {
    id: 'figma',
    name: 'Figma',
    Icon: SiFigma,
    color: '#F24E1E',
    category: 'tools',
  },
  vscode: {
    id: 'vscode',
    name: 'VS Code',
    Icon: VscVscode,
    color: '#38BDF8',
    category: 'tools',
  },
  docker: {
    id: 'docker',
    name: 'Docker',
    Icon: SiDocker,
    color: '#38BDF8',
    category: 'tools',
  },
}

export function TechBadgeIcon({
  techId,
  size = 18,
  showLabel = false,
  className = '',
}: {
  techId: string
  size?: number
  showLabel?: boolean
  className?: string
}) {
  const tech = TECH_REGISTRY[techId]
  if (!tech) return null
  const { Icon, name, color } = tech

  return (
    <div
      title={name}
      aria-label={name}
      className={`group/badge relative inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.06] hover:bg-white/[0.12] hover:border-white/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
        showLabel ? 'px-2.5 py-1.5' : 'p-2'
      } ${className}`}
    >
      <Icon
        size={size}
        style={{ color }}
        className="shrink-0 transition-transform duration-200 group-hover/badge:scale-110"
        aria-hidden="true"
      />
      {showLabel && (
        <span className="text-xs font-medium text-cream-100 leading-none">{name}</span>
      )}
    </div>
  )
}
