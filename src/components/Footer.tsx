import { Link } from "react-router-dom";
import { nav, site } from "../config/site";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-32 border-t border-white/10">
      <div className="container-x py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="font-display text-2xl font-bold tracking-tightest">
              {site.name}
              <span className="text-accent">.</span>
            </div>
            <p className="mt-3 text-sm text-ash">{site.tagline}</p>
            <SocialLinks className="mt-6" size="sm" />
          </div>

          <div className="flex gap-16">
            <div>
              <div className="eyebrow mb-4">Explore</div>
              <ul className="space-y-2">
                {nav.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-ash transition-colors hover:text-paper"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/5 pt-6 text-xs text-ash/70 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </span>
          <span>Designed &amp; built for the stage.</span>
        </div>
      </div>
    </footer>
  );
}
