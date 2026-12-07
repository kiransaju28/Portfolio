import Card from '../ui/Card'

const tones = ['peach', 'sea', 'ink']

export default function FintechCase({ data }) {
  return (
    <section id="fintech" className="fintech section">
      <style>{css}</style>
      <div className="container">
        <header className="fintech__head">
          <p className="eyebrow">{data.eyebrow}</p>
          <h2 className="section-title">{data.heading}</h2>
          <p className="section-intro">{data.intro}</p>
        </header>

        <div className="fintech__stats">
          {data.stats.map((stat, index) => (
            <Card
              className={`stat-card stat-card--${tones[index % tones.length]}`}
              key={stat.source + stat.stat}
            >
              <strong className="stat-card__value">{stat.stat}</strong>
              <span className="stat-card__source">{stat.source}</span>
              <p>{stat.note}</p>
            </Card>
          ))}
        </div>

        <div className="fintech__why">
          <div>
            <h3>{data.whyMeHeading}</h3>
            <p>{data.whyMeIntro}</p>
          </div>

          <div className="fintech__table-wrap">
            <table className="fintech__table" aria-label={data.whyMeHeading}>
              <thead>
                <tr>
                  <th scope="col">{data.tableLabels.need}</th>
                  <th scope="col">{data.tableLabels.evidence}</th>
                </tr>
              </thead>
              <tbody>
                {data.rows.map((row) => (
                  <tr key={row.need}>
                    <td data-label={data.tableLabels.need}>{row.need}</td>
                    <td data-label={data.tableLabels.evidence}>{row.evidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

const css = `
.fintech {
  background: color-mix(in srgb, var(--bg) 76%, var(--accent));
}

.fintech__head {
  max-width: 780px;
}

.fintech .section-title {
  max-width: 20ch;
}

.fintech__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 20px;
  margin-top: 48px;
}

.stat-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  border: 2px solid var(--text);
  box-shadow: 6px 6px 0 var(--text);
}

.stat-card__value {
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.7rem, 4.6vw, 4rem);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
}

.stat-card__source {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 1.4;
  opacity: 0.95;
  text-transform: uppercase;
}

.stat-card p {
  margin-top: 4px;
  font-size: 0.92rem;
  opacity: 0.95;
}

.stat-card--peach {
  background: var(--accent);
  color: var(--text);
}

.stat-card--sea {
  background: var(--muted);
  color: var(--text);
}

.stat-card--ink {
  background: var(--text);
  color: var(--bg);
}

.fintech__why {
  display: grid;
  grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.28fr);
  align-items: start;
  gap: clamp(28px, 5vw, 64px);
  margin-top: 72px;
}

.fintech__why h3 {
  font-size: clamp(1.9rem, 3vw, 2.7rem);
}

.fintech__why > div:first-child p {
  max-width: 40ch;
  margin-top: 14px;
  color: color-mix(in srgb, var(--text) 80%, var(--bg));
}

.fintech__table-wrap {
  overflow: hidden;
  border-radius: 18px;
  background: var(--text);
  color: var(--bg);
  box-shadow: 10px 10px 0 var(--muted);
}

.fintech__table {
  width: 100%;
  border-collapse: collapse;
}

.fintech__table th {
  padding: 18px 24px;
  background: color-mix(in srgb, var(--bg) 6%, var(--text));
  color: var(--muted);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-align: left;
  text-transform: uppercase;
}

.fintech__table td {
  padding: 20px 24px;
  border-top: 1px solid color-mix(in srgb, var(--bg) 16%, transparent);
  font-size: 0.93rem;
  vertical-align: top;
}

.fintech__table tbody td:first-child {
  width: 38%;
  color: var(--bg);
  font-weight: 700;
}

.fintech__table tbody td:last-child {
  color: color-mix(in srgb, var(--bg) 72%, var(--text));
}

@media (max-width: 900px) {
  .fintech__why {
    grid-template-columns: 1fr;
    margin-top: 52px;
  }
}

@media (max-width: 680px) {
  .fintech__table thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  .fintech__table,
  .fintech__table tbody,
  .fintech__table tr,
  .fintech__table td {
    display: block;
    width: 100%;
  }

  .fintech__table tr {
    padding: 20px 22px;
  }

  .fintech__table tbody tr + tr {
    border-top: 1px solid color-mix(in srgb, var(--bg) 16%, transparent);
  }

  .fintech__table td {
    padding: 0;
    border: 0;
  }

  .fintech__table tbody td:first-child {
    width: auto;
  }

  .fintech__table td + td {
    margin-top: 14px;
  }

  .fintech__table td::before {
    content: attr(data-label);
    display: block;
    margin-bottom: 5px;
    color: color-mix(in srgb, var(--muted) 58%, var(--bg));
    font-size: 0.64rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .fintech__table-wrap {
    box-shadow: 6px 6px 0 var(--muted);
  }
}
`

