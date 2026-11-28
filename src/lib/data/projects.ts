import { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'proj-agenda-aqui',
    title: 'Agenda Aqui',
    description:
      'Plataforma SaaS multi-tenant de agendamentos online: donos de negócio criam agendas configuráveis (horários semanais, datas específicas, vagas por sessão, formulário dinâmico) e clientes agendam com ou sem login.',
    technologies: [
      'Next.js 16',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'NextAuth',
      'Zod',
      'Tailwind CSS',
    ],
    featured: true,
  },
  {
    id: 'proj-bino-servicos',
    title: 'Bino Serviços',
    description:
      'Marketplace de fretes e transportes que conecta clientes e caminhoneiros: solicitação de fretes, lances competitivos, aceite pelo cliente, perfil do motorista e avaliações. Monorepo fullstack com API GraphQL.',
    technologies: [
      'NestJS',
      'GraphQL',
      'Next.js 16',
      'Prisma',
      'PostgreSQL',
      'Turborepo',
    ],
    featured: true,
  },
  {
    id: 'proj-gymnoter',
    title: 'GymNoter',
    description:
      'App de treino offline para celular e web: rotinas, registro de séries, cronômetro e sugestão de carga a partir do histórico, estimando o 1RM pela fórmula de Epley.',
    technologies: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
    featured: true,
  },
  {
    id: 'proj-xlsm-inspector',
    title: 'XLSM Inspector',
    description:
      'App desktop 100% offline que transforma planilhas Excel em texto pronto para IA: extrai fórmulas, código VBA e consultas Power Query, exporta em Markdown e JSON e nunca executa macros.',
    technologies: ['Tauri', 'Rust', 'React 19', 'TypeScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/LzMiguel/xlsm-inspector',
    featured: true,
  },
  {
    id: 'proj-md-to-html',
    title: 'Markdown to HTML',
    description:
      'Conversor de Markdown para HTML com pré-visualização em tempo real: mostra o código HTML gerado e a página renderizada em abas separadas.',
    technologies: ['Next.js 16', 'React 19', 'Tailwind CSS', 'Radix UI'],
    githubUrl: 'https://github.com/LzMiguel/md-to-html',
    featured: false,
  },
]
