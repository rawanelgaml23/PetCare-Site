/** Pets logo: paw badge + wordmark (pure SVG/CSS, no image file needed). */
export default function Logo() {
  return (
    <span className="logo">
      <svg className="logo__mark" viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f14437" />
            <stop offset="1" stopColor="#ff8a1f" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="14" fill="url(#logo-grad)" />
        <g fill="#fff">
          <ellipse cx="14.5" cy="21" rx="3.4" ry="4.4" transform="rotate(-18 14.5 21)" />
          <ellipse cx="21" cy="14.5" rx="3.6" ry="4.8" transform="rotate(-6 21 14.5)" />
          <ellipse cx="28" cy="14.5" rx="3.6" ry="4.8" transform="rotate(6 28 14.5)" />
          <ellipse cx="34.5" cy="21" rx="3.4" ry="4.4" transform="rotate(18 34.5 21)" />
          <path d="M24.5 23c-5.6 0-10.2 4.6-8.6 9.2 1.3 3.7 5.2 3.4 8.6 3.4s7.3.3 8.6-3.4c1.6-4.6-3-9.2-8.6-9.2z" />
        </g>
      </svg>
      <span className="logo__word">
        Pets<small>care</small>
      </span>
    </span>
  )
}
