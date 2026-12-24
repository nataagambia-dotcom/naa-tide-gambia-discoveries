import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({ staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Contact NaTAA Gambia | Tourism Business Enquiries" },
      { name: "description", content: "Contact NaTAA Gambia about your tourism business, authentic experience or interest in joining its independent tourism registry." },
      { property: "og:title", content: "Contact NaTAA Gambia — Connect with Our Tourism Registry" },
      { property: "og:description", content: "Start a conversation about showcasing your Gambian tourism business, place or experience with NaTAA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return <div id="top" className="min-h-screen bg-background text-foreground">
    <SiteHeader />
    <main className="nataa-enquiry">
      <Button asChild variant="ghost" className="nataa-enquiry-back"><Link to="/"><ArrowLeft />Back to NaTAA</Link></Button>
      <header className="nataa-enquiry-heading">
        <p><MessageCircle aria-hidden="true" /> Let’s connect</p>
        <h1>Contact NaTAA Gambia</h1>
        <div>Have a tourism business, a remarkable place or an authentic experience to share? Get in touch about joining NaTAA’s tourism registry, collaborating with us or making a general enquiry.</div>
      </header>
      <div className="nataa-enquiry-layout">
        <aside>
          <h2>Be part of The Smiling Coast story</h2>
          <p>We welcome enquiries from tourism businesses, local guides, cultural organisations and experience hosts across The Gambia.</p>
          <h3>Tell us about your business</h3>
          <p>Share what you offer, where you are based and how you would like to connect with NaTAA.</p>
          <h3>Other questions?</h3>
          <p>You can also contact us about our registry, place information or potential collaborations.</p>
        </aside>
        <form aria-label="Contact NaTAA enquiry form" aria-describedby="enquiry-availability" onSubmit={event => event.preventDefault()}>
          <h2>Your enquiry</h2>
          <p id="enquiry-availability" role="status" className="nataa-enquiry-notice">Enquiry sending is not available yet. This form will open once NaTAA’s delivery destination is connected. No information is collected or sent now.</p>
          <fieldset disabled>
            <div className="nataa-enquiry-fields">
              <label>Your name <span>*</span><Input name="name" autoComplete="name" required maxLength={100} /></label>
              <label>Email address <span>*</span><Input name="email" type="email" autoComplete="email" required maxLength={255} /></label>
              <label>Business or organisation<Input name="business" autoComplete="organization" maxLength={100} /></label>
              <label>Location in The Gambia<Input name="location" maxLength={100} /></label>
              <label className="nataa-enquiry-wide">What would you like to discuss?<select name="topic" defaultValue="join"><option value="join">Join the tourism registry</option><option value="collaboration">Collaboration or partnership</option><option value="correction">Update place or business information</option><option value="general">General enquiry</option></select></label>
              <label className="nataa-enquiry-wide">Your message <span>*</span><Textarea name="message" required maxLength={1000} rows={6} /></label>
            </div>
            <Button type="submit" disabled className="nataa-enquiry-send">Send enquiry <ArrowRight /></Button>
          </fieldset>
        </form>
      </div>
    </main>
    <HomeFooter />
  </div>;
}