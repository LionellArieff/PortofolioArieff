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
    color: '#1572B6',
    category: 'frontend',
  },
  javascript: {
    id: 'javascript',
    name: 'JavaScript',
    Icon: SiJavascript,
    color: '#EAB308',
    category: 'frontend',
  },
  typescript: {
    id: 'typescript',
    name: 'TypeScript',
    Icon: SiTypescript,
    color: '#3178C6',
    category: 'frontend',
  },
  react: {
    id: 'react',
    name: 'React',
    Icon: SiReact,
    color: '#0EA5E9',
    category: 'frontend',
  },
  tailwindcss: {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    Icon: SiTailwindcss,
    color: '#06B6D4',
    category: 'frontend',
  },
  flutter: {
    id: 'flutter',
    name: 'Flutter',
    Icon: SiFlutter,
    color: '#02569B',
    category: 'frontend',
  },
  dart: {
    id: 'dart',
    name: 'Dart',
    Icon: SiDart,
    color: '#0175C2',
    category: 'frontend',
  },
  php: {
    id: 'php',
    name: 'PHP',
    Icon: SiPhp,
    color: '#777BB4',
    category: 'backend',
  },
  laravel: {
    id: 'laravel',
    name: 'Laravel',
    Icon: SiLaravel,
    color: '#FF2D20',
    category: 'backend',
  },
  python: {
    id: 'python',
    name: 'Python',
    Icon: SiPython,
    color: '#3776AB',
    category: 'backend',
  },
  mysql: {
    id: 'mysql',
    name: 'MySQL',
    Icon: SiMysql,
    color: '#4479A1',
    category: 'database',
  },
  postgresql: {
    id: 'postgresql',
    name: 'PostgreSQL',
    Icon: SiPostgresql,
    color: '#4169E1',
    category: 'database',
  },
  firebase: {
    id: 'firebase',
    name: 'Firebase',
    Icon: SiFirebase,
    color: '#F59E0B',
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
    color: '#24292E',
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
    color: '#007ACC',
    category: 'tools',
  },
  docker: {
    id: 'docker',
    name: 'Docker',
    Icon: SiDocker,
    color: '#2496ED',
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
      className={`group/badge relative inline-flex items-center justify-center gap-1.5 rounded-xl border border-brown-200/75 bg-cream-50/90 hover:bg-cream-50 hover:border-brown-300 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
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
        <span className="text-xs font-medium text-brown-700 leading-none">{name}</span>
      )}
    </div>
  )
}
