export function StubPage({ title }: { title: string }) {
  return (
    <article className="page-text" aria-labelledby="stub-title">
      <h1 className="page-title" id="stub-title">{title}</h1>
      <p className="page-text__lead">Раздел в работе.</p>
    </article>
  )
}
