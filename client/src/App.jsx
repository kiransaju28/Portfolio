import Navbar from './components/ui/Navbar'
import Footer from './components/ui/Footer'
import useContent from './hooks/useContent'
import sectionRegistry, { navLabels } from './sectionRegistry'

export default function App() {
  const { sections, loading, error } = useContent()

  const heading = sections.find((section) => section.key === 'heading')?.data
  const navItems = sections.map((section) => ({
    key: section.key,
    label: navLabels[section.key] || section.key
  }))
  const resume = heading?.ctas?.find((cta) => cta.download)

  return (
    <>
      <style>{globalCss}</style>

      {!loading && !error && (
        <Navbar name={heading?.name} items={navItems} resume={resume} />
      )}

      <main>
        {loading && <p className="status">Loading portfolio…</p>}

        {error && (
          <p className="status status--error">
            Could not load content: {error}
          </p>
        )}

        {!loading &&
          !error &&
          sections.map((section) => {
            const Section = sectionRegistry[section.key]

            if (!Section) {
              return null
            }

            return <Section key={section.key} data={section.data} />
          })}
      </main>

      {!loading && !error && (
        <Footer name={heading?.name} title={heading?.title} />
      )}
    </>
  )
}

const globalCss = `
:root {
  /* Combination #340 — colors.elwyn.co
     Peach Red #f15a30 · Sea Green #00b49b · Neutral Gray #b6bfc1 */
  --bg: #b6bfc1; /* TODO: Neutral Gray — adjust lightness if needed */
  --text: #101a18; /* TODO: dark ink used for contrast */
  --accent: #f15a30; /* TODO: Peach Red */
  --muted: #00b49b; /* TODO: Sea Green */
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

h1,
h2,
h3,
h4 {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  line-height: 1.05;
  letter-spacing: -0.025em;
}

p {
  margin: 0;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  display: block;
  max-width: 100%;
}

::selection {
  background: var(--accent);
  color: var(--text);
}

:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}

.container {
  width: min(1120px, 100% - 48px);
  margin-inline: auto;
}

.section {
  padding: 96px 0;
  scroll-margin-top: 76px;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: color-mix(in srgb, var(--muted) 20%, var(--text));
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.eyebrow::before {
  content: "";
  width: 22px;
  height: 2px;
  background: var(--muted);
}

.section-title {
  margin-top: 16px;
  font-size: clamp(2.2rem, 5vw, 4rem);
}

.section-intro {
  max-width: 60ch;
  margin-top: 18px;
  color: color-mix(in srgb, var(--text) 80%, var(--bg));
  font-size: 1.05rem;
}

.status {
  display: grid;
  place-items: center;
  min-height: 70vh;
  padding: 24px;
  font-size: 1.05rem;
  text-align: center;
}

.status--error {
  width: min(640px, calc(100% - 48px));
  min-height: 0;
  margin: 96px auto;
  padding: 24px;
  border: 2px solid var(--accent);
  border-radius: 14px;
}

@media (max-width: 640px) {
  .container {
    width: min(1120px, 100% - 36px);
  }

  .section {
    padding: 64px 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
`
