// TODO: verify these placeholder figures and sources before publishing.
module.exports = {
  key: 'fintech',
  order: 4,
  data: {
    eyebrow: 'Why fintech is growing',
    heading: 'Money is moving. The tooling should keep up.',
    intro:
      'Fintech keeps growing because more people are entering the financial system, more payments are becoming digital, and every new rail needs software that is fast, clear, and trustworthy.',
    stats: [
      {
        stat: '1.4B',
        source: 'World Bank · Global Findex 2021',
        note: 'Adults still outside the formal financial system.'
      },
      {
        stat: '71%',
        source: 'World Bank · Global Findex 2021',
        note: 'Account ownership in developing economies, up from 42% in 2011.'
      },
      {
        stat: '$2.2T',
        source: 'McKinsey · Global Payments Report 2023',
        note: 'Annual payments revenue pool, still growing as cash converts to digital.'
      }
    ],
    whyMeHeading: 'Why me',
    whyMeIntro:
      'Fintech needs engineers who can move quickly without being careless with money. That is the engineer I am building myself into.',
    tableLabels: {
      need: 'What you need',
      evidence: 'What I bring'
    },
    rows: [
      {
        need: 'Reliable backend systems',
        evidence:
          'Built a double-entry ledger with idempotent transfers, reconciliation, and audit-friendly data models.'
      },
      {
        need: 'Product judgement',
        evidence:
          'Designed budgeting flows end to end, including empty states, error copy, and the questions users ask first.'
      },
      {
        need: 'Comfort with regulation',
        evidence:
          'Learning payments rails, KYC/AML basics, and data-privacy trade-offs; I document decisions so they can be reviewed.'
      }
    ]
  }
}
