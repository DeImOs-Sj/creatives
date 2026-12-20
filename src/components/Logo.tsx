import logo from '../assets/logo.png'

interface LogoProps {
  className?: string
}

/** The Shloq wordmark, painted with `currentColor` so it works on paper and on ink. */
export function Logo({ className = '' }: LogoProps) {
  const mask = `url(${logo})`
  return (
    <span
      role="img"
      aria-label="Shloq"
      className={`inline-block bg-current ${className}`}
      style={{
        aspectRatio: '1174 / 525',
        maskImage: mask,
        WebkitMaskImage: mask,
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  )
}
