import Link from 'next/link'

interface LogoProps {
  className?: string
}

export default function Logo({ className = 'text-2xl' }: LogoProps) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 font-display font-bold ${className} hover:scale-105 transition-transform duration-300 group`}>
      <span className="text-primary text-2xl font-black group-hover:text-accent transition-colors duration-300">◈</span>
      <div className="flex items-baseline gap-0.5">
        <span className="font-display font-bold text-light-text group-hover:text-primary transition-colors duration-300">Autolink</span>
        <span className="font-body font-light text-light-text-secondary">infotech</span>
      </div>
    </Link>
  )
}
