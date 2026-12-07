export default function Navbar({ name, items, resume }) {
  return (
    <header className="navbar">
      <style>{css}</style>
      <div className="container navbar__inner">
        <a className="navbar__brand" href="#heading" aria-label={name}>
          <span className="navbar__mark" aria-hidden="true" />
          <span>{name}</span>
        </a>

        <nav aria-label="Primary">
          <ul className="navbar__links">
            {items.map((item) => (
              <li key={item.key}>
                <a href={`#${item.key}`}>{item.label}</a>
              </li>
            ))}
            {resume && (
              <li>
                <a className="navbar__resume" href={resume.href} download="">
                  {resume.label}
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}

const css = `
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--text);
  color: var(--bg);
  border-bottom: 3px solid var(--accent);
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 14px;
  padding-bottom: 14px;
}

.navbar__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.05rem;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.navbar__mark {
  width: 15px;
  height: 15px;
  flex: none;
  border-radius: 50%;
  background: var(--muted);
  border: 2px solid var(--accent);
}

.navbar__links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.navbar__links a {
  display: inline-block;
  padding: 7px 11px;
  border-radius: 999px;
  color: color-mix(in srgb, var(--bg) 84%, var(--text));
  font-size: 0.82rem;
  font-weight: 600;
  transition: background 0.2s ease, color 0.2s ease;
}

.navbar__links a:hover {
  background: color-mix(in srgb, var(--bg) 12%, var(--text));
  color: var(--bg);
}

.navbar__links .navbar__resume {
  margin-left: 4px;
  border: 1px solid var(--muted);
  color: var(--muted);
}

.navbar__links .navbar__resume:hover {
  background: var(--muted);
  color: var(--text);
}

@media (max-width: 760px) {
  .navbar__inner {
    justify-content: center;
    padding-top: 9px;
    padding-bottom: 9px;
  }

  .navbar__brand {
    display: none;
  }

  .navbar__links {
    justify-content: center;
    gap: 1px;
  }

  .navbar__links a {
    padding: 6px 7px;
    font-size: 0.73rem;
  }

  .navbar__links .navbar__resume {
    margin-left: 2px;
  }
}
`

