import { Lightbulb, Package, HeartHandshake, Check } from 'lucide-react'
import { Card, Photo, Reveal } from './ui.jsx'

const pillars = [
  ['01', Lightbulb, 'bg-orange', 'Business Ideas, Investment & Collaboration', 'Exploring promising ideas, opportunities, investments and strategic collaborations.'],
  ['02', Package, 'bg-purple', 'Building & Developing Consumer Brands', 'Creating, developing and growing consumer-focused brands.'],
  ['03', HeartHandshake, 'bg-[#8fbfa8]', 'Meaningful Social Impact', 'Supporting communities and contributing towards meaningful social development.'],
]
const saath = ['Supporting underprivileged families', 'Providing essential food items', 'Nourishing lives', 'Building stronger communities']

export default function Ventures() {
  return (
    <>
      <section id="virexac" className="bg-ink text-cream">
        <div className="mx-auto max-w-6xl">
          <Reveal text="A New Chapter. A Bigger Vision." className="text-5xl md:text-7xl" />
          <p className="mt-6 mb-14 text-xl">VIREXAC Private Limited, established <time dateTime="2026-08-14">14 August 2026</time>.</p>
          <div className="grid md:grid-cols-3 gap-8 text-ink">
            {pillars.map(([n, Icon, color, title, text], i) => (
              <Card key={n} delay={i * 0.15}>
                <div className="relative h-36 mb-6" aria-hidden>
                  <div className={`blob left-0 top-2 size-32 grid place-content-center text-white ${color}`}><Icon size={52} /></div>
                  <div className="blob left-28 top-0 size-10 bg-lavender" />
                </div>
                <p className="font-display text-purple text-2xl">{n}</p>
                <h3 className="text-2xl my-3">{title}</h3><p>{text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section id="impact" className="bg-orange/20">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-14 items-center">
          <Photo src="/profile.png" alt="Saath community initiative" hint="Add a photo of Saath’s work: public/saath.jpg" className="aspect-square rounded-[45%_55%_40%_60%/55%_45%_55%_45%]" />
          <div>
            <Reveal text="Business with Purpose. Impact with Meaning." className="text-4xl md:text-6xl" />
            <p className="mt-8">Alongside his entrepreneurial activities, Vishaal Ghag continues his social contribution through Visshall Charitable Trust and its initiative, Saath.</p>
            <p className="mt-6 mb-4 font-semibold">Saath focuses on:</p>
            <ul className="space-y-3">{saath.map((s) => <li key={s} className="flex gap-3"><Check className="text-purple shrink-0" />{s}</li>)}</ul>
          </div>
        </div>
      </section>
    </>
  )
}
