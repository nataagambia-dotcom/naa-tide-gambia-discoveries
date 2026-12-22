import { Link, useLocation } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Compass,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Music2,
  Newspaper,
  MessageCircle,
  Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/nataa-logo.png.asset.json";
import { NATAA_INSTAGRAM, NATAA_INSTAGRAM_HANDLE, openNataaAssistant } from "@/lib/nataa-contact";

const groups = [
  {
    title: "Explore",
    links: [
      { label: "Tourism Sites & Places", to: "/tourism-sites" },
      { label: "Browse by Themes", to: "/themes" },
      { label: "Explore by Region", to: "/regions" },
      { label: "Tourism Map", to: "/map" },
      { label: "Wonders of The Gambia", to: "/wonders-of-the-gambia" },
    ],
  },
  {
    title: "Discover",
    links: [
      { label: "Culture & Heritage", to: "/culture-heritage" },
      { label: "Things to Do", to: "/things-to-do" },
      { label: "Experience The Gambia", to: "/experience" },
      { label: "Gambia Beyond", to: "/beyond" },
      { label: "Stories of The Gambia", to: "/stories" },
    ],
  },
  {
    title: "Plan & follow",
    links: [
      { label: "Visit The Gambia", to: "/visit" },
      { label: "Smart Travel Planner", to: "/let-us-choose" },
      { label: "Your Trip Planner", to: "/trip-planner" },
      { label: "Gambia Travel News", to: "/travel-news" },
      { label: "NaTAA Challenge", to: "/challenge" },
    ],
  },
] as const;

const socials = [
  { label: "Instagram", href: NATAA_INSTAGRAM, Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/nataagambia", Icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/@nataagambia", Icon: Youtube },
  { label: "TikTok", href: "https://www.tiktok.com/@nataagambia", Icon: Music2 },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/nataagambia", Icon: Linkedin },
];

export function HomeFooter() {
  const { pathname } = useLocation();
  if (pathname !== "/") return null;
  return (
    <footer className="hf">
      <div className="flag-band h-1.5" aria-hidden="true" />
      <div className="hf-journey">
        <div className="hf-journey-inner">
          <span className="hf-journey-icon">
            <Compass aria-hidden="true" />
          </span>
          <div>
            <p>Your journey begins here</p>
            <h2>Ready to discover The Smiling Coast?</h2>
            <span>
              Remarkable places, living traditions and unforgettable experiences are waiting across
              The Gambia.
            </span>
          </div>
          <Link to="/tourism-sites">
            Explore tourism sites <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="hf-main">
        <div className="hf-brand">
          <img
            src={logo.url}
            alt="NaTAA Gambia — Let’s Go2 Gambia"
            width={170}
            height={100}
            loading="lazy"
          />
          <p>Your Digital Gateway to Explore The Smiling Coast of Africa</p>
          <p className="hf-about">
            NaTAA Gambia is an independent digital tourism registry dedicated to documenting,
            classifying, and showcasing The Gambia’s rich tapestry of heritage sites, landmarks,
            and authentic experiences to a global audience.
          </p>
          <nav className="hf-about-links" aria-label="About NaTAA">
            <Link to="/about" className="hf-about-link">About NaTAA Gambia</Link>
            <Link to="/why-the-gambia" className="hf-about-link">Why The Gambia Is Uniquely Positioned in Africa</Link>
            <Link to="/digital-tourism" className="hf-about-link">Digital Tourism in The Gambia</Link>
            <Link to="/digital-heritage" className="hf-about-link">Digital Heritage &amp; Local Knowledge</Link>
          </nav>
          <strong>Come. Experience. Belong.</strong>
          <div className="hf-socials" aria-label="NaTAA social media">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`NaTAA Gambia on ${label}`}
                title={label}
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {groups.map((group) => (
          <nav key={group.title} className="hf-link-group" aria-label={group.title}>
            <h3>{group.title}</h3>
            {group.links.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
        ))}

        <div className="hf-contact">
          <h3>Get in touch</h3>
          <p className="hf-business-invite">Have a tourism business or experience to share? Contact us about joining NaTAA.</p>
          <Button asChild variant="outline" className="hf-business-contact"><Link to="/contact"><MessageCircle aria-hidden="true" />Contact NaTAA Gambia<ArrowRight aria-hidden="true" /></Link></Button>
          <p>
            <MapPin aria-hidden="true" />
            <span>
              <small>Location</small>
              <strong>The Gambia, West Africa</strong>
            </span>
          </p>
          <Link to="/travel-news">
            <Newspaper aria-hidden="true" />
            <span>
              <small>Latest updates</small>
              <strong>Read Gambia Travel News</strong>
            </span>
          </Link>
          <a href="#nataa-newsletter">
            <Mail aria-hidden="true" />
            <span>
              <small>Stay connected</small>
              <strong>Newsletter details coming later</strong>
            </span>
          </a>
          <button type="button" onClick={openNataaAssistant}>
            Ask NaTAA Assistant <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav className="hf-travel-row" aria-label="Travel further">
        <Link to="/discover-our-gambia">Discover Your Gambia</Link>
        <Link to="/beyond/senegambia">Nearby Escapes: Senegambia</Link>
        <Link to="/beyond/west-africa">West Africa Overland: Start in The Gambia</Link>
      </nav>

      <div className="hf-collab">
        <p className="hf-collab-label">In collaboration with</p>
        <div className="hf-collab-logos">
          <figure className="hf-logo">
            <img
              src="/partners/gambia-tourism-board.png"
              alt="Gambia Tourism Board"
              width={150}
              height={96}
              loading="lazy"
            />
            <figcaption>Gambia Tourism Board</figcaption>
          </figure>
          <figure className="hf-logo">
            <img
              src="/partners/ncac.png"
              alt="National Centre for Arts and Culture"
              width={120}
              height={118}
              loading="lazy"
            />
            <figcaption>National Centre for Arts &amp; Culture</figcaption>
          </figure>
        </div>
      </div>

      <div className="hf-bottom">
        <p>
          © {new Date().getFullYear()} <strong>NaTAA Gambia.</strong> All rights reserved.
        </p>
        <span>Let’s Go2 Gambia · Come. Experience. Belong.</span>
        <span className="hf-app-soon"><strong>NaTAA Gambia App</strong> — Coming Soon</span>
        <a href="#top">
          Back to top <ArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
