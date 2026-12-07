export default function Card({ className = '', children }) {
  return (
    <>
      <style>{css}</style>
      <div className={`card ${className}`.trim()}>{children}</div>
    </>
  )
}

const css = `
.card {
  border-radius: 18px;
  padding: 28px;
}
`

