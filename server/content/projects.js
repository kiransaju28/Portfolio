// TODO: replace project copy, metrics, and links with your own before publishing.
module.exports = {
  key: 'projects',
  order: 3,
  data: {
    eyebrow: 'Selected work',
    heading: 'Projects that handle real money.',
    intro:
      'Placeholder projects from my portfolio. Each one is a small system built around a real financial problem, with the trade-offs written down.',
    labels: {
      problem: 'Problem',
      role: 'Role',
      impact: 'Impact',
      tech: 'Tech stack',
      github: 'GitHub',
      live: 'Live demo'
    },
    projects: [
      {
        title: 'Ledgerline',
        summary: 'A small double-entry ledger API for a wallet product.',
        problem:
          'Wallet balances were stitched together from several tables and manual fixes, making every payout a leap of faith.',
        role:
          'Designed the data model and REST API; built idempotent transfers, balance snapshots, and reconciliation endpoints.',
        tech: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
        impact:
          'Cut daily reconciliation from hours to minutes and made every balance traceable to a journal entry.',
        links: {
          github: 'https://github.com/kiran-v-saju/ledgerline',
          live: 'https://example.com'
        }
      },
      {
        title: 'Spendwise',
        summary: 'A budgeting dashboard for freelancers with irregular income.',
        problem:
          'Freelancers could see their transactions but not where the money was going or what was safe to spend this month.',
        role:
          'Sole designer and developer; modelled cash-flow forecasts and built the React dashboard.',
        tech: ['React', 'Vite', 'Node.js', 'MongoDB'],
        impact:
          'Turned a raw CSV export into a weekly spending plan in under two minutes.',
        links: {
          github: 'https://github.com/kiran-v-saju/spendwise',
          live: 'https://example.com'
        }
      },
      {
        title: 'Signal',
        summary: 'A rules-based service for flagging unusual card activity.',
        problem:
          'A small fintech needed a second pair of eyes on suspicious transactions without hiring a data team.',
        role:
          'Built the rule evaluation and alerting service, and wrote the scoring tests used for tuning thresholds.',
        tech: ['Python', 'FastAPI', 'MongoDB', 'Docker'],
        impact:
          'Flagged high-risk test transactions with 92% precision on a labelled sample.',
        links: {
          github: 'https://github.com/kiran-v-saju/signal',
          live: 'https://example.com'
        }
      }
    ]
  }
}
