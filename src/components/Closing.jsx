import { Mail, Phone, Linkedin } from "lucide-react";
import { Card, Reveal } from "./ui.jsx";

// Replace the placeholders with real details.
const contacts = [
  [Mail, "Email", "vishalghag01@gmail.com"],
  [Phone, "Contact", "9004161918"],
  [Linkedin, "LinkedIn", "https://www.linkedin.com/in/vishaal-ghag-0a04b1432"],
];

export default function Closing() {
  return (
    <>
      <section id="vision" className="relative text-center overflow-hidden">
        <div className="blob left-[5%] top-16 size-20 bg-orange" />
        <div className="blob right-[6%] bottom-16 size-32 bg-lavender" />
        <div className="relative mx-auto max-w-4xl">
          <Reveal
            text="Building a Better Tomorrow"
            className="text-3xl md:text-4xl text-purple mb-10"
          />
          <blockquote>
            <Reveal
              as="p"
              text="“Meaningful change begins with initiative, responsibility and consistent action.”"
              className="font-display font-extrabold text-4xl md:text-6xl leading-tight"
            />
          </blockquote>
          <p className="mt-10 mx-auto max-w-2xl">
            His broader vision is to develop sustainable businesses, create
            opportunities and contribute meaningfully to society, particularly
            by supporting underprivileged families and communities.
          </p>
        </div>
      </section>
      <section id="contact" className="bg-lavender">
        <div className="mx-auto max-w-6xl">
          <Reveal
            text="Let’s Create Something Meaningful."
            className="text-5xl md:text-7xl mb-14"
          />
          <address className="not-italic grid md:grid-cols-3 gap-8">
            {contacts.map(([Icon, label, value], i) => (
              <Card key={label} delay={i * 0.1}>
                <Icon className="text-purple mb-4" />
                <h3 className="text-xl">{label}</h3>
                <p className="break-words">{value}</p>
              </Card>
            ))}
          </address>
        </div>
      </section>
      <footer className="bg-ink text-cream px-6 py-10 text-center">
        <p className="font-display text-2xl">Vishaal Ghag</p>
        <p className="text-sm mt-2">Copyright © 2026 Vishaal Ghag.</p>
      </footer>
    </>
  );
}
