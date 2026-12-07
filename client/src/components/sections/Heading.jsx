import Button from '../ui/Button'

export default function Heading({ data }) {
  return (
    <section id="heading" className="hero">
      <style>{css}</style>
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__role">{data.title}</p>
          <h1 className="hero__name">{data.name}</h1>
          <p className="hero__tagline">{data.tagline}</p>

          <div className="hero__actions">
            {data.ctas.map((cta) => (
              <Button
                key={cta.label}
                href={cta.href}
                variant={cta.variant}
                download={cta.download}
                external={cta.external}
              >
                {cta.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="hero__photo-wrap">
          <img
            className="hero__photo"
            src={data.photo}
            alt={data.name}
            width="800"
            height="800"
          />
        </div>
      </div>
    </section>
  )
}

const css = `
.hero {
  display: flex;
  align-items: center;
  min-height: calc(100vh - 68px);
  padding: 64px 0 96px;
  border-bottom: 1px solid color-mix(in srgb, var(--text) 24%, transparent);
  background:
    radial-gradient(
      circle at 82% 30%,
      color-mix(in srgb, var(--muted) 26%, transparent) 0,
      transparent 38%
    ),
    var(--bg);
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  align-items: center;
  gap: clamp(40px, 7vw, 88px);
}

.hero__copy {
  max-width: 720px;
}

.hero__role {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: color-mix(in srgb, var(--muted) 34%, var(--text));
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.hero__role::before {
  content: "";
  width: 10px;
  height: 10px;
  flex: none;
  border-radius: 50%;
  background: var(--muted);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--muted) 25%, transparent);
}

.hero__name {
  margin-top: 20px;
  font-size: clamp(3rem, 7.4vw, 6.4rem);
  letter-spacing: -0.04em;
}

.hero__tagline {
  max-width: 54ch;
  margin-top: 26px;
  color: color-mix(in srgb, var(--text) 74%, var(--bg));
  font-size: clamp(1.05rem, 1.8vw, 1.25rem);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 36px;
}

.hero__photo-wrap {
  position: relative;
  justify-self: center;
}

.hero__photo {
  width: clamp(250px, 28vw, 380px);
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border: 6px solid var(--bg);
  border-radius: 50%;
  box-shadow:
    0 0 0 8px var(--muted),
    20px 20px 0 8px var(--accent);
}

@media (max-width: 900px) {
  .hero {
    min-height: 0;
    padding: 44px 0 72px;
  }

  .hero__grid {
    grid-template-columns: 1fr;
    gap: 56px;
  }

  .hero__photo-wrap {
    order: -1;
  }

  .hero__name {
    font-size: clamp(2.8rem, 12vw, 4.8rem);
  }
}

@media (max-width: 480px) {
  .hero__photo {
    width: min(270px, 72vw);
    box-shadow:
      0 0 0 6px var(--muted),
      12px 12px 0 4px var(--accent);
  }

  .hero__actions {
    flex-direction: column;
    align-items: stretch;
  }
}
`

