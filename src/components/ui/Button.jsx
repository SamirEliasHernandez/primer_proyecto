import { Link } from 'react-router-dom'

export function Button({
  as: Component = 'button',
  children,
  className = '',
  variant = 'primary',
  ...props
}) {
  const buttonType = Component === 'button' ? { type: 'button' } : {}

  return (
    <Component
      className={`button button-${variant} ${className}`.trim()}
      {...buttonType}
      {...props}
    >
      {children}
    </Component>
  )
}

export function LinkButton(props) {
  return <Button as={Link} {...props} />
}
