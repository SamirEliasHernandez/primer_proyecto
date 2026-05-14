import { LinkButton } from './Button'

export function EmptyState({
  actionLabel,
  actionTo,
  children,
  icon: Icon,
  title,
}) {
  return (
    <section className="empty-state">
      {Icon ? <Icon aria-hidden="true" /> : null}
      <div>
        <h2>{title}</h2>
        <p>{children}</p>
      </div>
      {actionLabel && actionTo ? (
        <LinkButton to={actionTo}>{actionLabel}</LinkButton>
      ) : null}
    </section>
  )
}
