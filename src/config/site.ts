/**
 * Single source of truth for all site content.
 * Change links / text / tracks here — nothing is hardcoded elsewhere.
 * Note: internal navigation uses relative routes, so moving to a new
 * domain requires NO changes here.
 */

export const site = {
  name: "ATAELAY",
  tagline: "Unleashing Sonic Dreams",
  intro:
    "Electronic & melodic dubstep producer crafting cinematic sound — from club-ready drops to game and film audio.",
  copyrightYear: 2026,
  // Used only for SEO / share links. Update this when you move domains.
  // Leave empty to fall back to whatever domain the site is served from.
  canonicalUrl: "",
};

/** Streaming + social. Each has the public profile URL used for buttons/links. */
export const links = {
  spotify:
    "https://open.spotify.com/artist/6mDpMStVi13wDpu0UKveWC?si=KIcj-YyIRRCnDeytEpSUUg",
  appleMusic: "https://music.apple.com/us/artist/ataelay/1641089096",
  soundcloud: "https://soundcloud.com/min-min-maui-wowei",
  youtube: "https://www.youtube.com/@ataelay",
  instagram: "https://www.instagram.com/ataelay______/",
  facebook: "https://www.facebook.com/lwinmin1998",
  // Booking inbox — update to your preferred address.
  email: "lwinmin1998@gmail.com",
};

/** IDs pulled from the profile URLs above, used to build live embeds. */
export const embeds = {
  // open.spotify.com/embed/artist/<id>
  spotifyArtistId: "6mDpMStVi13wDpu0UKveWC",
  // embed.music.apple.com/us/artist/<slug>/<id>
  appleArtistPath: "us/artist/ataelay/1641089096",
  // soundcloud.com/<user>
  soundcloudUser: "min-min-maui-wowei",
};

/**
 * Featured YouTube videos. Paste the video ID (the part after watch?v=).
 * Leave the array empty to just show the "Visit channel" call-to-action.
 * Example: { id: "dQw4w9WgXcQ", title: "Our Agony — Official Visualizer" }
 */
export const videos: { id: string; title: string }[] = [
  { id: "1jJ3_nsBLCk", title: "Our Agony" },
];

/** Services advertised on the old site. */
export const services = [
  {
    title: "Game Sound Design",
    desc: "Adaptive, immersive audio for interactive worlds — UI, ambience, and combat that reacts to the player.",
  },
  {
    title: "SFX Design",
    desc: "Bespoke sound effects engineered from the ground up, from impacts and risers to signature one-shots.",
  },
  {
    title: "Film Sound Design",
    desc: "Cinematic soundscapes and scoring that carry emotion and tension across every frame.",
  },
];

export const nav = [
  { label: "Home", to: "/" },
  { label: "Music", to: "/music" },
  { label: "Video", to: "/video" },
  { label: "Services", to: "/services" },
  { label: "Booking", to: "/booking" },
];
