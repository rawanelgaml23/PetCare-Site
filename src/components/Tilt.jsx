/** Card that leans toward the mouse pointer (3D tilt). The look lives in `.tilt` (base.css). */
export default function Tilt({ as: Tag = 'div', max = 6, className = '', children, ...rest }) {
  const handleMove = (event) => {
    if (event.pointerType === 'touch') return
    const el = event.currentTarget
    const box = el.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    el.style.setProperty('--tilt-x', `${(0.5 - y) * max}deg`)
    el.style.setProperty('--tilt-y', `${(x - 0.5) * max}deg`)
  }

  const handleLeave = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <Tag
      className={`tilt ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {children}
    </Tag>
  )
}
