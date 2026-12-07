import Card from '../ui/Card'

export default function Passion({ data }) {
  return (
    <section id="passion" className="passion section">
      <style>{css}</style>
      <div className="container">
        <div className="passion__head">
          <div>
            <p className="eyebrow">{data.eyebrow}</p>
            <h2 className="section-title">{data.headline}</h2>
          </div>

          <div className="passion__copy">
            {data.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="passion__grid">
          {data.highlights.map((highlight) => (
            <Card key={highlight.label} className="passion-card">
              <span className="passion-card__icon" aria-hidden="true">
                {highlight.icon}
              </span>
              <h3>{highlight.label}</h3>
              <p>{highlight.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

const css = `
.passion {
  background: var(--text);
  color: var(--bg);
}

.passion .eyebrow {
  color: color-mix(in srgb, var(--muted) 58%, var(--bg));
}

.passion .section-title {
  max-width: 15ch;
  color: var(--bg);
}

.passion__head {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: end;
  gap: clamp(32px, 6vw, 80px);
}

.passion__copy {
  display: grid;
  gap: 18px;
  color: color-mix(in srgb, var(--bg) 72%, var(--text));
  font-size: 1.02rem;
}

.passion__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 56px;
}

.passion-card {
  border: 1px solid color-mix(in srgb, var(--bg) 18%, transparent);
  background: color-mix(in srgb, var(--bg) 7%, var(--text));
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.passion-card:hover {
  transform: translateY(-4px);
  border-color: var(--muted);
}

.passion-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--muted);
  color: var(--text);
  font-size: 1.25rem;
  font-weight: 700;
}

.passion-card h3 {
  margin-top: 22px;
  color: var(--bg);
  font-size: 1.35rem;
}

.passion-card p {
  margin-top: 10px;
  color: color-mix(in srgb, var(--bg) 72%, var(--text));
  font-size: 0.95rem;
}

@media (max-width: 900px) {
  .passion__head {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .passion .section-title {
    max-width: 20ch;
  }

  .passion__grid {
    grid-template-columns: 1fr;
    margin-top: 40px;
  }
}
`

