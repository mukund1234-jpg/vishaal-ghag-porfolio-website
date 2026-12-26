import { ChevronDown } from 'lucide-react'
import { Photo, Reveal } from './ui.jsx'

export default function Hero() {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${((e.clientX - r.left) / r.width - 0.5) * 20}px`)
    e.currentTarget.style.setProperty('--y', `${((e.clientY - r.top) / r.height - 0.5) * 20}px`)
  }
  return (
    <header onMouseMove={move} className="relative min-h-screen px-6 pt-28 pb-20 bg-gradient-to-br from-cream via-lavender to-cream">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-[1.25fr_1fr] gap-14 items-center">
        <div>
          <p className="font-semibold text-purple text-xl">Vishaal Ghag</p>
          <p className="mb-6">Entrepreneur | Founder | Social Contributor</p>
          <Reveal as="h1" text="Building Businesses. Transforming Lives." className="text-6xl md:text-7xl xl:text-8xl" />
          <p className="mt-8 max-w-xl">Vishaal Ghag is a Mumbai-born entrepreneur and social contributor, born in 1985. His professional journey spans hospitality, entrepreneurship, business development and community initiatives.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#journey" className="btn bg-purple text-white">Explore My Journey</a>
            <a href="#vision" className="btn bg-white">My Vision</a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm" style={{ translate: 'var(--x,0) var(--y,0)' }}>
          <div className="blob -top-8 -left-6 size-24 bg-orange z-10" />
          <div className="blob -bottom-10 -right-4 size-32 bg-purple z-10" />
          <div className="blob top-1/3 -right-6 size-14 bg-lavender z-10" />
          <div className="clay p-4 !rounded-t-full">
            <Photo eager src="/profile.png" alt="Portrait of Vishaal Ghag" hint="Add public/portrait.png" className="aspect-[4/5] rounded-t-full rounded-b-3xl" />
          </div>
          <div className="clay absolute -left-4 bottom-12 z-20 px-5 py-3 font-semibold">Born in Mumbai, 1985</div>
          <div className="clay absolute -right-3 top-16 z-20 px-5 py-3 font-semibold">VIREXAC, 2026</div>
        </div>
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-5 left-1/2 -translate-x-1/2 motion-safe:animate-bounce"><ChevronDown /></a>
    </header>
  )
}
