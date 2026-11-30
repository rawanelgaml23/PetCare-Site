import { useHashRoute } from './useHashRoute'

/** Link that gets an `is-active` class when its page is open. `end` = exact match only. */
export default function NavLink({ to, end = false, className = '', children, ...rest }) {
  const path = useHashRoute()
  const active = end ? path === to : path === to || path.startsWith(`${to}/`)

  return (
    <a
      href={`#${to}`}
      className={`${className} ${active ? 'is-active' : ''}`.trim()}
      aria-current={active ? 'page' : undefined}
      {...rest}
    >
      {children}
    </a>
  )
}
