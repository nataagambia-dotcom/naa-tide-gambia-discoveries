import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Instagram, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { ImageCredits } from "@/components/ImageCredits";
import { NATAA_INSTAGRAM, NATAA_INSTAGRAM_HANDLE, openNataaAssistant } from "@/lib/nataa-contact";
import townHeroes from "@/data/town-heroes.json";

const gallery = [
  { key: "banjul", title: "Banjul", note: "Capital stories & city landmarks" },
  { key: "sanyang", title: "Sanyang", note: "Atlantic sands & coastal life" },
  { key: "serrekunda", title: "Serrekunda", note: "Market colour & everyday Gambia" },
  { key: "wassu", title: "Wassu", note: "Ancient stone circles" },
  { key: "janjanbureh", title: "Janjanbureh", note: "River journeys & living history" },
  { key: "lamin", title: "Lamin Lodge", note: "Mangroves at sunrise" },
  { key: "juffureh", title: "Albreda & Juffureh", note: "Heritage on the north bank" },
  { key: "tanji", title: "Tanji", note: "Fishing boats & ocean horizons" },
] as const;

export function HomeNewsletter() {
  return (
    <section
      id="nataa-newsletter"
      className="home-newsletter"
      aria-labelledby="home-newsletter-title"
    >
      <img className="home-newsletter-photo" src={townHeroes.lamin.src} alt="" loading="lazy" />
      <div className="home-newsletter-pattern" aria-hidden="true" />
      <div className="home-newsletter-inner">
        <p className="home-newsletter-kicker">
          <Mail aria-hidden="true" />
          Stay connected
        </p>
        <h2 id="home-newsletter-title">
          Let’s keep in touch.<span>Get the latest from The Smiling Coast</span>
        </h2>
        <p>
          Travel inspiration, remarkable places, living culture and new NaTAA guides—shared when
          there is something worth discovering.
        </p>
        <div
          className="home-newsletter-form"
          role="group"
          aria-label="Newsletter subscriptions coming soon"
        >
          <label className="sr-only" htmlFor="newsletter-email">
            Newsletter email address
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Newsletter subscriptions coming soon"
            disabled
          />
          <button type="button" disabled>
            Coming soon <ArrowRight aria-hidden="true" />
          </button>
        </div>
        <p className="home-newsletter-privacy">
          <ShieldCheck aria-hidden="true" />
          No email is collected yet. Subscription details will be added later.
        </p>
      </div>
      <ImageCredits
        entries={[
          {
            label: "Lamin Lodge newsletter background",
            credit: townHeroes.lamin.credit,
            source: townHeroes.lamin.source,
          },
        ]}
      />
    </section>
  );
}

export function HomeSupport() {
  return (
    <section className="home-support" aria-labelledby="home-support-title">
      <div className="home-support-card">
        <span className="home-support-icon">
          <Sparkles aria-hidden="true" />
        </span>
        <h2 id="home-support-title">Still have questions?</h2>
        <p>
          Not sure where to go, when to visit or what suits your journey? Ask our virtual assistant,
          built around NaTAA’s own tourism collection.
        </p>
        <div className="home-support-actions">
          <button type="button" onClick={openNataaAssistant}>
            Ask NaTAA Assistant <ArrowRight aria-hidden="true" />
          </button>
          <Link to="/visit">
            Browse the travel guide <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomeSocialGallery() {
  return (
    <section className="home-social" aria-labelledby="home-social-title">
      <div className="home-social-inner">
        <header className="home-social-head">
          <div>
            <p className="home-social-kicker">
              <Instagram aria-hidden="true" />
              NaTAA Gambia · Social gallery
            </p>
            <h2 id="home-social-title">
              See The Gambia <span>through NaTAA</span>
            </h2>
            <p>
              Follow our own collection of places, culture, coast and river stories. Tag{" "}
              <strong>{NATAA_INSTAGRAM_HANDLE}</strong> to share your Smiling Coast moments.
            </p>
          </div>
          <a
            className="home-social-follow"
            href={NATAA_INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram aria-hidden="true" />
            {NATAA_INSTAGRAM_HANDLE}
          </a>
        </header>

        <div className="home-social-profile">
          <span className="home-social-avatar">
            <img src="/favicon.png" alt="" width={52} height={52} />
          </span>
          <div>
            <strong>{NATAA_INSTAGRAM_HANDLE}</strong>
            <p>Places, people and inspiration from The Smiling Coast of Africa.</p>
          </div>
          <span>NaTAA editorial selection</span>
        </div>

        <div className="home-social-grid">
          {gallery.map((item) => {
            const photo = townHeroes[item.key];
            return (
              <Link
                key={item.key}
                to="/discover/$slug"
                params={{ slug: item.key }}
                className="home-social-tile"
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" width={520} height={520} />
                <span className="home-social-tile-copy">
                  <strong>{item.title}</strong>
                  <small>{item.note}</small>
                </span>
                <span className="home-social-tile-arrow" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </Link>
            );
          })}
        </div>
        <div className="home-social-bottom">
          <p>Each photograph opens its NaTAA town guide.</p>
          <a href={NATAA_INSTAGRAM} target="_blank" rel="noopener noreferrer">
            <Instagram aria-hidden="true" />
            View more on Instagram <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <ImageCredits
          entries={gallery.map((item) => ({
            label: item.title,
            credit: townHeroes[item.key].credit,
            source: townHeroes[item.key].source,
          }))}
        />
      </div>
    </section>
  );
}
