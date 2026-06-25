import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { links, site, services } from "../config/site";
import Magnetic from "../components/Magnetic";
import Reveal from "../components/Reveal";
import SocialLinks from "../components/SocialLinks";
import { ArrowUpRight, SpotifyIcon, AppleMusicIcon } from "../components/icons";

const word = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: "0%",
    transition: { delay: 0.1 + i * 0.08, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Home() {
  const titleWords = site.name.split("");

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-screen flex-col justify-center pt-28">
        <div className="container-x">
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-ash backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-glow opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-glow" />
              </span>
              Electronic · Melodic Dubstep · Sound Design
            </div>
          </Reveal>

          {/* Animated name */}
          <h1 className="font-display text-[18vw] font-bold leading-[0.85] tracking-tightest sm:text-[14vw] lg:text-[11rem]">
            <span className="flex overflow-hidden">
              {titleWords.map((c, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={word}
                  initial="hidden"
                  animate="show"
                  className="inline-block"
                >
                  {c}
                </motion.span>
              ))}
            </span>
          </h1>

          <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <Reveal delay={0.5}>
              <p className="max-w-md text-lg text-ash">
                <span className="text-gradient font-display text-2xl font-medium">
                  {site.tagline}
                </span>
                <br />
                <span className="mt-3 block">{site.intro}</span>
              </p>
            </Reveal>

            <Reveal delay={0.6}>
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href={links.spotify}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-primary"
                  >
                    <SpotifyIcon className="h-4 w-4" /> Listen on Spotify
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href={links.appleMusic}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-ghost"
                  >
                    <AppleMusicIcon className="h-4 w-4" /> Apple Music
                  </a>
                </Magnetic>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Scroll hint */}
        <Reveal delay={0.9} className="container-x mt-16">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-ash">
            <span className="h-px w-10 bg-ash/50" />
            Scroll to explore
          </div>
        </Reveal>
      </section>

      {/* MARQUEE */}
      <section className="relative overflow-hidden border-y border-white/10 py-6">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center gap-8">
              {[
                site.tagline,
                "Game Audio",
                "Film Sound",
                "Melodic Dubstep",
                "SFX Design",
                "Original Music",
              ].map((t, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="flex items-center gap-8 font-display text-2xl font-medium text-ash/70"
                >
                  {t}
                  <span className="text-accent">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* QUICK SECTIONS */}
      <section className="container-x py-28">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { to: "/music", title: "Music", desc: "Stream the latest releases across every platform." },
            { to: "/video", title: "Video", desc: "Visualizers and official videos from the channel." },
            { to: "/services", title: "Services", desc: "Game, film and SFX sound design for your project." },
          ].map((card, i) => (
            <Reveal key={card.to} delay={i * 0.08}>
              <Link
                to={card.to}
                data-cursor="hover"
                className="group glass relative block h-full overflow-hidden p-7 transition-all duration-500 hover:border-white/25"
              >
                <div className="flex items-start justify-between">
                  <h3 className="font-display text-2xl font-semibold">
                    {card.title}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 text-ash transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-paper" />
                </div>
                <p className="mt-3 text-sm text-ash">{card.desc}</p>
                <span className="pointer-events-none absolute -bottom-px left-0 h-px w-0 bg-gradient-to-r from-accent-glow to-accent transition-all duration-500 group-hover:w-full" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="container-x pb-28">
        <Reveal>
          <div className="eyebrow mb-10">What I do</div>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="h-full">
              <div className="group glass relative h-full overflow-hidden p-8 transition-all duration-500 hover:border-white/25">
                <div className="font-display text-5xl font-bold text-gradient opacity-80">
                  0{i + 1}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-ash">{s.desc}</p>
                <span className="pointer-events-none absolute inset-x-0 -bottom-px h-px w-0 bg-gradient-to-r from-accent-glow to-accent transition-all duration-500 group-hover:w-full" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pb-10">
        <Reveal>
          <div className="glass relative overflow-hidden p-10 text-center md:p-16">
            <h2 className="font-display text-3xl font-bold tracking-tightest sm:text-5xl">
              Let’s build something <span className="text-gradient">unheard</span>.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-ash">
              Booking shows, collaborations and sound design commissions.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4">
              <Magnetic>
                <Link to="/booking" className="btn-primary">
                  Get in touch <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Magnetic>
              <SocialLinks className="mt-4 justify-center" size="sm" />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
