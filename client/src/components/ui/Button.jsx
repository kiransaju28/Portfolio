export default function Button({ href, children, variant = 'primary', download = false, external = false }) {
  const externalProps = external ? { target: '_blank', rel: 'noreferrer' } : {}

  return (
    <>
      <style>{css}</style>
      <a
        className={`btn btn--${variant}`}
        href={href}
        {...(download ? { download: '' } : {})}
        {...externalProps}
      >
        <span>{children}</span>
        <span className="btn__icon" aria-hidden="true">
          {download ? '↓' : '→'}
        </span>
      </a>
    </>
  )
}

const css = `
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 14px 24px;
  border-radius: 999px;
  border: 2px solid var(--text);
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, color 0.2s ease;
}

.btn:hover {
  transform: translate(-2px, -2px);
}

.btn__icon {
  font-size: 1.05rem;
  line-height: 1;
}

.btn--primary {
  background: var(--accent);
  color: var(--text);
  box-shadow: 4px 4px 0 var(--text);
}

.btn--primary:hover {
  box-shadow: 7px 7px 0 var(--text);
}

.btn--secondary {
  background: transparent;
  color: var(--text);
}

.btn--secondary:hover {
  background: var(--text);
  color: var(--bg);
  box-shadow: 4px 4px 0 var(--accent);
}
`

