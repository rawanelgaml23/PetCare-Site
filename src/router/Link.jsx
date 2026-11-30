/** Internal link. Use it instead of <a> for page navigation. */
export default function Link({ to, children, ...rest }) {
  return (
    <a href={`#${to}`} {...rest}>
      {children}
    </a>
  )
}
