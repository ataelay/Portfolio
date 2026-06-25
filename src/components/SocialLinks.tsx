import { links } from "../config/site";
import {
  SpotifyIcon,
  AppleMusicIcon,
  SoundcloudIcon,
  YoutubeIcon,
  InstagramIcon,
  FacebookIcon,
} from "./icons";
import type { ComponentType, SVGProps } from "react";

type Item = { label: string; href: string; Icon: ComponentType<SVGProps<SVGSVGElement>> };

const items: Item[] = [
  { label: "Spotify", href: links.spotify, Icon: SpotifyIcon },
  { label: "Apple Music", href: links.appleMusic, Icon: AppleMusicIcon },
  { label: "SoundCloud", href: links.soundcloud, Icon: SoundcloudIcon },
  { label: "YouTube", href: links.youtube, Icon: YoutubeIcon },
  { label: "Instagram", href: links.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: links.facebook, Icon: FacebookIcon },
];

export default function SocialLinks({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-9 w-9" : "h-11 w-11";
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {items.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={label}
          title={label}
          className={`group relative grid ${dim} place-items-center rounded-full border border-white/10 bg-white/[0.03] text-ash transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:text-paper`}
        >
          <Icon className="h-[18px] w-[18px]" />
          <span className="pointer-events-none absolute -inset-px rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-40" style={{ background: "radial-gradient(circle, #7c5cff, transparent 70%)" }} />
        </a>
      ))}
    </div>
  );
}
