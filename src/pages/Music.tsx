import { embeds, links } from "../config/site";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import SocialLinks from "../components/SocialLinks";
import { ArrowUpRight } from "../components/icons";

export default function Music() {
  const spotifySrc = `https://open.spotify.com/embed/artist/${embeds.spotifyArtistId}?utm_source=generator&theme=0`;
  const appleSrc = `https://embed.music.apple.com/${embeds.appleArtistPath}`;
  const soundcloudSrc = `https://w.soundcloud.com/player/?url=${encodeURIComponent(
    `https://soundcloud.com/${embeds.soundcloudUser}`
  )}&color=%237c5cff&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=true`;

  return (
    <div className="container-x pt-36 pb-10">
      <SectionHeading
        eyebrow="Music"
        title="The sound, everywhere you listen."
        description="Live from the source — these players always reflect the latest releases. Pick your platform and press play."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {/* Spotify */}
        <Reveal className="lg:col-span-2">
          <div className="glass overflow-hidden p-2">
            <iframe
              title="Spotify player"
              src={spotifySrc}
              width="100%"
              height="420"
              loading="lazy"
              frameBorder={0}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              className="rounded-xl"
            />
          </div>
        </Reveal>

        {/* SoundCloud */}
        <Reveal>
          <div className="glass h-full overflow-hidden p-2">
            <iframe
              title="SoundCloud player"
              src={soundcloudSrc}
              width="100%"
              height="420"
              loading="lazy"
              frameBorder={0}
              allow="autoplay"
              scrolling="no"
              className="rounded-xl"
            />
          </div>
        </Reveal>

        {/* Apple Music */}
        <Reveal delay={0.05}>
          <div className="glass h-full overflow-hidden p-2">
            <iframe
              title="Apple Music player"
              src={appleSrc}
              width="100%"
              height="420"
              loading="lazy"
              frameBorder={0}
              allow="autoplay *; encrypted-media *; clipboard-write"
              sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
              className="rounded-xl bg-black"
            />
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-12">
        <div className="glass flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-xl font-semibold">
              Follow to never miss a drop
            </h3>
            <p className="mt-1 text-sm text-ash">
              New music, remixes and sound packs across all platforms.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:items-end">
            <SocialLinks size="sm" />
            <a
              href={links.spotify}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 text-sm text-ash transition-colors hover:text-paper"
            >
              Open full profile <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
