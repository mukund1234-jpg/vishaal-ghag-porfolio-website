import { Briefcase, GraduationCap, UtensilsCrossed, ConciergeBell } from 'lucide-react'
import { Card, Reveal } from './ui.jsx'

const about = ['Mumbai-born entrepreneur', 'Hospitality background', 'Business development experience', 'Entrepreneurial journey', 'Social contribution and community initiatives']
const education = [
  [GraduationCap, 'Khalsa College, Mumbai', 'Higher Secondary Education in Science.'],
  [ConciergeBell, 'Hospitality Management', 'Professional studies.'],
  [UtensilsCrossed, 'ITC Hotels', 'Internship and exposure to hospitality operations.'],
]
const timeline = [
  ['', 'Second-Hand Automobile Business', 'Explored buying and selling vehicles with a business associate, gaining experience in independent business operations, customer relationships and commercial transactions.'],
  ['25 January 2010', 'First Restaurant Venture', 'Independently established and operated a restaurant business for approximately 36 months.'],
  ['2016', 'Social Contribution', 'Established a charitable trust and began initiatives to support underprivileged families and people in need.'],
  ['During the pandemic', 'COVID-19 Community Support', 'Participated in food distribution and community-support initiatives during the pandemic.'],
  ['30 March 2022', 'Return to Hospitality', 'Established and operated another restaurant business, gaining further experience in operations, staffing, team management and business administration. The business closed following the sale of the rented premises.'],
]

export default function Story() {
  return (
    <>
      <section id="about">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-14">
          <div>
            <Reveal text="A Journey of Entrepreneurship & Purpose" className="text-4xl md:text-6xl" />
            <p className="mt-8">Born in Mumbai, Vishaal Ghag brings together a hospitality background, business development experience and an entrepreneurial journey, alongside social contribution and community initiatives.</p>
            <div className="relative mt-12 h-64" aria-hidden>
              <div className="blob left-4 top-6 size-44 bg-lavender" />
              <div className="blob left-40 top-0 size-28 bg-orange" />
              <div className="blob left-44 top-32 size-24 bg-purple" />
            </div>
          </div>
          <ul className="space-y-5 self-center">
            {about.map((t, i) => <li key={t} className={i % 2 ? 'md:ml-12' : ''}><Card delay={i * 0.08} className="!py-6 flex gap-4 items-center font-semibold"><Briefcase className="text-purple shrink-0" />{t}</Card></li>)}
          </ul>
        </div>
      </section>
      <section id="journey" className="bg-lavender">
        <div className="mx-auto max-w-6xl">
          <Reveal text="The Foundation of My Journey" className="text-4xl md:text-6xl mb-14" />
          <div className="grid md:grid-cols-3 gap-8">
            {education.map(([Icon, title, text], i) => (
              <Card key={title} delay={i * 0.15}><Icon size={40} className="text-purple mb-6" /><h3 className="text-2xl mb-3">{title}</h3><p>{text}</p></Card>
            ))}
          </div>
        </div>
      </section>
      <section>
        <div className="mx-auto max-w-3xl">
          <Reveal text="From Ideas to Enterprise" className="text-4xl md:text-6xl mb-14" />
          <ol className="timeline relative pl-10 space-y-10">
            <div aria-hidden className="absolute left-2 inset-y-0 w-1.5 rounded bg-lavender"><div className="timeline-fill h-full origin-top rounded bg-purple" /></div>
            {timeline.map(([date, title, text]) => (
              <li key={title} className="relative">
                <span aria-hidden className="absolute -left-10 top-9 size-5 rounded-full bg-orange ring-4 ring-cream" />
                <Card>{date && <p className="text-purple font-semibold mb-2">{date}</p>}<h3 className="text-2xl mb-3">{title}</h3><p>{text}</p></Card>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
