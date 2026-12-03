import { useScrollReveal } from '../hooks/useScrollReveal'

/**
 * Reusable scroll-triggered reveal container with optional stagger delay.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-base ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </Tag>
  )
}
