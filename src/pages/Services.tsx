import { Link } from "react-router-dom";
import { services } from "../config/site";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import { ArrowUpRight } from "../components/icons";

const process = [
  { step: "01", title: "Brief", desc: "We talk through your vision, references and technical needs." },
  { step: "02", title: "Design", desc: "I craft and iterate on sounds tailored to your project." },
  { step: "03", title: "Deliver", desc: "Mixed, mastered and game/film-ready files in your format." },
];

export default function Services() {
  return (
    <div className="container-x pt-36 pb-10">
      <SectionHeading
        eyebrow="Services"
        title="Sound design that moves people."
        description="From interactive game audio to cinematic film soundscapes and custom SFX — engineered to fit your world."
      />

      {/* Service cards */}
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <div
              data-cursor="hover"
              className="group glass relative h-full overflow-hidden p-8 transition-all duration-500 hover:border-white/25"
            >
              <div className="font-display text-6xl font-bold text-white/5 transition-colors duration-500 group-hover:text-white/10">
                0{i + 1}
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">{s.desc}</p>
              <span className="pointer-events-none absolute inset-x-0 -bottom-px h-px w-0 bg-gradient-to-r from-accent-glow to-accent transition-all duration-500 group-hover:w-full" />
            </div>
          </Reveal>
        ))}
      </div>

      {/* Process */}
      <section className="mt-28">
        <Reveal>
          <div className="eyebrow mb-10">How it works</div>
        </Reveal>
        <div className="grid gap-10 md:grid-cols-3">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08}>
              <div className="relative">
                <div className="font-display text-sm text-accent">{p.step}</div>
                <h3 className="mt-2 font-display text-xl font-semibold">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-ash">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <Reveal className="mt-24">
        <div className="glass flex flex-col items-start justify-between gap-6 p-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tightest sm:text-3xl">
              Have a project in mind?
            </h2>
            <p className="mt-2 text-ash">
              Tell me about it and let’s shape its sound.
            </p>
          </div>
          <Magnetic>
            <Link to="/booking" className="btn-primary">
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Magnetic>
        </div>
      </Reveal>
    </div>
  );
}
