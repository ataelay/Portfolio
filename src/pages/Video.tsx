import { videos, links } from "../config/site";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { ArrowUpRight, YoutubeIcon } from "../components/icons";

export default function Video() {
  const hasVideos = videos.length > 0;

  return (
    <div className="container-x pt-36 pb-10">
      <SectionHeading
        eyebrow="Video"
        title="Visuals for the sound."
        description="Official videos, visualizers and live moments. Watch the full collection on YouTube."
      />

      {hasVideos ? (
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {videos.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.06}>
              <div className="glass overflow-hidden p-2">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl">
                  <iframe
                    title={v.title}
                    src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
                <div className="px-3 py-3">
                  <h3 className="font-display text-lg font-semibold">{v.title}</h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal className="mt-14">
          <a
            href={links.youtube}
            target="_blank"
            rel="noreferrer noopener"
            data-cursor="hover"
            className="group glass relative flex flex-col items-center justify-center overflow-hidden px-8 py-24 text-center transition-all duration-500 hover:border-white/25"
          >
            <div className="grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-paper transition-transform duration-500 group-hover:scale-110">
              <YoutubeIcon className="h-9 w-9" />
            </div>
            <h3 className="mt-8 font-display text-3xl font-bold tracking-tightest">
              Watch on YouTube
            </h3>
            <p className="mt-3 max-w-md text-ash">
              The full video catalogue lives on the channel — visualizers, releases
              and behind-the-scenes.
            </p>
            <span className="btn-primary mt-8">
              Open channel <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </Reveal>
      )}

      {hasVideos && (
        <Reveal className="mt-12 text-center">
          <a
            href={links.youtube}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-ghost"
          >
            <YoutubeIcon className="h-4 w-4" /> See all on YouTube
          </a>
        </Reveal>
      )}
    </div>
  );
}
