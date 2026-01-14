import { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'proj-1',
    title: 'Automacao de coleta de dados de planilha de cotrole',
    description:
      'Planilha Excel com VBA para automação da coleta e análise de dados de pedidos e avaliacao de metas.',
    technologies: ['Excel', 'VBA'],
    githubUrl: 'https://github.com/luizmiguel/risk-assessment-system', // TO-DO: substituir pelo link correto
    featured: true,
    comments:
      'Primeiro contato que tive com VBA que veio de uma necessidade de ter um consolidado das informações de uma planilha de controle de pedidos.',
  },
  {
    id: 'proj-2',
    title: 'Dashboard de KPIs da Empresa',
    description:
      'Dashboard corporativo com dados diarios e com evolucao das metas de vendas da empresa.',
    technologies: ['Excel', 'Power Query', 'DAX'],
    githubUrl: 'https://app.powerbi.com/dashboard-demo', // TO-DO: substituir pelo link correto
    featured: true,
  },
  {
    id: 'proj-3',
    title: 'Automação de Processos de Auditoria',
    description:
      'Sistema VBA para automatização de processos de auditoria interna, incluindo checklist digital, análise de não-conformidades e geração de relatórios padronizados.',
    technologies: ['VBA', 'Excel', 'Access', 'Business Intelligence'],
    githubUrl: 'https://github.com/luizmiguel/audit-automation',
    featured: true,
  },
  {
    id: 'proj-4',
    title: 'Analisador de Supply Chain',
    description:
      'Ferramenta para análise e otimização de cadeia de suprimentos utilizando modelo SCOR, com simulação de cenários e recomendações automatizadas.',
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Supply Chain Analytics'],
    githubUrl: 'https://github.com/luizmiguel/supply-chain-analyzer',
    featured: false,
  },
  {
    id: 'proj-5',
    title: 'Sistema de Notificações Inteligentes',
    description:
      'Aplicação para envio de notificações automatizadas baseadas em regras de negócio, integração com múltiplas APIs e sistemas de monitoramento.',
    technologies: ['VBA', 'JSON', 'REST APIs', 'Excel'],
    githubUrl: 'https://github.com/luizmiguel/smart-notifications',
    featured: false,
  },
  {
    id: 'proj-6',
    title: 'Genealogy Research Tool',
    description:
      'Ferramenta desenvolvida para pesquisa genealógica automatizada, com integração de bases de dados públicas e geração de árvores familiares.',
    technologies: ['Python', 'Web Scraping', 'Data Analysis', 'Genealogy'],
    githubUrl: 'https://github.com/luizmiguel/genealogy-tool',
    featured: false,
  },
]
