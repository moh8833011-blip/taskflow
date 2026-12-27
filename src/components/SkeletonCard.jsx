export default function SkeletonCard() {
  return (
    <article className="task-card task-card-skeleton" aria-hidden="true">
      <span className="skeleton skeleton-line skeleton-line-lg" />
      <span className="skeleton skeleton-line" />
      <span className="skeleton skeleton-line skeleton-line-sm" />
      <div className="skeleton-row">
        <span className="skeleton skeleton-pill" />
        <span className="skeleton skeleton-pill" />
      </div>
    </article>
  )
}
