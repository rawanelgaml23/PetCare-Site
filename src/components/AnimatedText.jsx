import { Fragment } from 'react'

/** Letter-by-letter "write on" animation. Screen readers get the plain text. */
export default function AnimatedText({ text, delay = 0, step = 0.035, className = '' }) {
  const words = text.split(' ')
  const starts = words.reduce(
    (acc, _word, i) => [...acc, i === 0 ? 0 : acc[i - 1] + words[i - 1].length],
    [],
  )

  return (
    <span className={`anim-text ${className}`.trim()}>
      <span className="sr-only">{text}</span>
      {words.map((word, w) => (
        <Fragment key={w}>
          {w > 0 && ' '}
          <span className="anim-word" aria-hidden="true">
            {Array.from(word).map((char, c) => (
              <span
                className="anim-char"
                key={c}
                style={{ '--d': `${delay + (starts[w] + c) * step}s` }}
              >
                {char}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  )
}
