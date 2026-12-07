export default function Footer({ name, title }) {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <style>{css}</style>
      <div className="container footer__inner">
        <p className="footer__name">{name}</p>
        <p className="footer__meta">
          {title} <span aria-hidden="true">·</span> © {year}
        </p>
      </div>
    </footer>
  )
}

const css = `
.footer {
  background: var(--text);
  color: var(--bg);
  border-top: 4px solid var(--accent);
  padding: 36px 0;
}

.footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.footer__name {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.35rem;
  letter-spacing: -0.02em;
}

.footer__meta {
  color: color-mix(in srgb, var(--bg) 68%, var(--text));
  font-size: 0.85rem;
}
`

