import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Phone, Mail, Check, ShieldCheck, ChevronDown } from "lucide-react";
import { TESTIMONIALS, WORK, workSrc } from "../data/index.js";
import usePhoneNumber from "../usePhoneNumber.js";
import { getClickId } from "../tracking.js";

// Dedicated Google Ads landing page for the balcony ad group (/balcony-waterproofing).
// Every claim here is already on the site (Home, services, FAQs) or came from the owner-reviewed page copy.
// Same Formspree endpoint, click-id fields and conversion event as the Home contact form.

const AQUA = "#0a8fa6";
const AQUA_HOVER = "#0a7285";
const SITE = "https://www.aquatightwaterproofing.au";
const URL = `${SITE}/balcony-waterproofing`;
const TITLE = "Balcony Waterproofing Melbourne | Aquatight Waterproofing";
const DESC =
  "Leaking balcony? AS3740 certified balcony waterproofing and leak repair across Melbourne's Bayside, Mornington Peninsula and Eastern Suburbs. Free inspection and quote.";

const FAQS = [
  {
    q: "Can you waterproof a balcony without removing the tiles?",
    a: "Often, yes. Aqua Pods give us access to the membrane without lifting the tiles, and some balconies can be waterproofed over the existing surface. We'll check yours and recommend the best option.",
  },
  {
    q: "How do I know my balcony waterproofing has failed?",
    a: "Damp patches on the ceiling or walls below, mould, lifting tiles or a musty smell. Book a free inspection if you're worried.",
  },
  { q: "Do I get a certificate?", a: "Yes. Every job gets a waterproofing certificate on completion." },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Our waterproofers are licensed and fully insured, and all work is done to AS3740.",
  },
  { q: "Where do you work?", a: "Melbourne's Bayside suburbs, the Mornington Peninsula and the Eastern Suburbs." },
];

const STEPS = [
  { t: "Free inspection", d: "we find the source of the leak and check the surface, drainage falls and height." },
  { t: "Clear quote", d: "what we found, what we recommend and what it costs. No obligation." },
  { t: "The work", d: "done to the Australian Standard (AS3740) by our own licensed team, not subcontractors." },
  { t: "Certificate", d: "a waterproofing certificate when the job is done, backed by our workmanship warranty." },
];

const inputClass =
  "w-full rounded-lg border border-neutral-300 bg-white px-3 py-3 text-base text-neutral-800 focus:outline-none focus:ring-2 focus:ring-aqua-500";

function CallButton({ className = "", light = false }) {
  const phone = usePhoneNumber();
  return (
    <a
      href={`tel:${phone.tel}`}
      className={`inline-flex items-center justify-center gap-2 font-semibold text-base px-6 py-3.5 rounded-xl transition-colors ${
        light ? "bg-white hover:bg-neutral-50" : "text-white"
      } ${className}`}
      style={light ? { color: AQUA } : { backgroundColor: AQUA }}
    >
      <Phone className="w-5 h-5" />
      Call {phone.display}
    </a>
  );
}

function QuoteForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const data = new FormData(e.target);
    try {
      const res = await fetch(e.target.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error("Form send failed");
      setSubmitted(true);
      // Same Google Ads "Form Enquiry" conversion as the Home form (only on a real successful send)
      if (window.gtag) {
        window.gtag("event", "conversion", { send_to: "AW-17961494205/qDQbCNummLQcEL3N2vRC" });
      }
    } catch {
      alert("Sorry, your message didn't send. Please call us instead.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center space-y-2 py-6">
        <div className="mx-auto w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "#f0fafb" }}>
          <Check className="w-6 h-6" style={{ color: AQUA }} />
        </div>
        <h3 className="text-lg font-semibold text-neutral-900">Enquiry sent!</h3>
        <p className="text-neutral-600 text-base">Thanks for reaching out. We'll be in touch shortly with your obligation-free quote.</p>
      </div>
    );
  }

  return (
    <form action="https://formspree.io/f/meewklkk" method="POST" onSubmit={handleSubmit} className="space-y-3">
      <input type="text" name="_gotcha" className="hidden" tabIndex="-1" autoComplete="off" />
      <input type="hidden" name="_subject" value="New enquiry from Aquatight Waterproofing website (balcony page)" />
      <input type="hidden" name="service" value="Balcony waterproofing (landing page)" />
      <input type="hidden" name="gclid" value={getClickId("gclid")} />
      <input type="hidden" name="gbraid" value={getClickId("gbraid")} />
      <input type="hidden" name="wbraid" value={getClickId("wbraid")} />
      <div>
        <label htmlFor="bq-name" className="block text-sm font-semibold text-neutral-700 mb-1">Name</label>
        <input id="bq-name" type="text" name="name" autoComplete="name" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="bq-phone" className="block text-sm font-semibold text-neutral-700 mb-1">Phone</label>
        <input id="bq-phone" type="tel" name="phone" autoComplete="tel" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="bq-suburb" className="block text-sm font-semibold text-neutral-700 mb-1">Suburb</label>
        <input id="bq-suburb" type="text" name="suburb" autoComplete="address-level2" className={inputClass} />
      </div>
      <div>
        <label htmlFor="bq-message" className="block text-sm font-semibold text-neutral-700 mb-1">What's happening?</label>
        <textarea
          id="bq-message"
          name="message"
          rows="3"
          placeholder="e.g. water coming through the ceiling below"
          className={`${inputClass} resize-none`}
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 text-white text-base font-semibold py-3.5 rounded-xl transition-colors disabled:opacity-60"
        style={{ backgroundColor: AQUA }}
        onMouseEnter={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = AQUA_HOVER)}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = AQUA)}
      >
        <Mail className="w-5 h-5" />
        {submitting ? "Sending…" : "Get my free quote"}
      </button>
      <p className="text-sm text-neutral-600 text-center">Free, no-obligation inspection. Certificate issued on every completed job.</p>
    </form>
  );
}

function Photo({ id, alt, caption, to }) {
  const img = (
    <img
      src={workSrc(id, 800)}
      srcSet={`${workSrc(id, 800)} 800w, ${workSrc(id, 1600)} 1600w`}
      sizes="(min-width: 640px) 448px, calc(100vw - 32px)"
      width="800"
      height="600"
      loading="lazy"
      decoding="async"
      alt={alt}
      className="w-full h-auto rounded-2xl"
    />
  );
  return (
    <figure>
      {to ? <Link to={to}>{img}</Link> : img}
      {caption && <figcaption className="mt-2 text-sm text-neutral-600">{caption}</figcaption>}
    </figure>
  );
}

export default function BalconyWaterproofing() {
  const review = TESTIMONIALS.find((t) => t.name === "Tim L.");
  const job = (slug) => WORK.find((p) => p.slug === slug);
  const mordialloc = job("balcony-mordialloc");
  const bayside = job("tiled-balcony-bayside");

  return (
    <div className="bg-white">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content={`${SITE}/logos/aqua-tight.png`} />
        <meta property="og:locale" content="en_AU" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
        <meta name="twitter:image" content={`${SITE}/logos/aqua-tight.png`} />
        <link rel="canonical" href={URL} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": URL,
          name: "Balcony Waterproofing",
          description: DESC,
          url: URL,
          provider: { "@id": `${SITE}/#business` },
          areaServed: "Melbourne, Victoria, Australia",
          serviceType: "Waterproofing",
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        })}</script>
      </Helmet>

      {/* Hero: headline, call button and the short form on the first screen (phone) */}
      <section className="pt-20 pb-8 lg:pt-28 lg:pb-14" style={{ background: "linear-gradient(135deg, #0a1f25 0%, #074955 55%, #0a8fa6 100%)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-6 lg:gap-12 items-start">
          <div className="text-white">
            <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">Balcony Waterproofing Melbourne</h1>
            <p className="mt-3 text-base sm:text-lg text-white/90 leading-relaxed">
              Leaking balcony? We find the cause and fix it. Where the balcony allows, we can repair it without lifting the tiles.
            </p>
            <p className="mt-3 flex items-start gap-2 text-sm sm:text-base text-white/85">
              <ShieldCheck className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>AS3740 certified (the Australian waterproofing standard) · Fully insured · 18+ years waterproofing</span>
            </p>
            <CallButton light className="mt-4 w-full sm:w-auto" />
          </div>

          <div id="contact" className="scroll-mt-20 bg-white rounded-2xl p-4 sm:p-6 shadow-xl">
            <h2 className="font-serif text-xl font-bold text-neutral-900 mb-3">Get a free quote</h2>
            <QuoteForm />
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-12 text-neutral-700 text-base leading-relaxed">
        {mordialloc && (
          <div className="max-w-md mx-auto">
            <Photo id={mordialloc.id} alt={`${mordialloc.caption}, ${mordialloc.place}`} caption={`${mordialloc.caption}, ${mordialloc.place}`} />
          </div>
        )}

        <section>
          <h2 className="font-serif text-2xl font-bold text-neutral-900 mb-3">Balcony leaking into the room below?</h2>
          <p className="mb-3">
            Water from a failed balcony membrane shows up as damp patches on the ceiling or walls under it, mould, lifting tiles or a musty
            smell. It gets worse slowly and quietly, so it is worth checking early.
          </p>
          <p>We offer a free inspection. We'll tell you exactly what we find and what, if anything, needs doing.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-neutral-900 mb-3">Fixing a balcony without ripping up the tiles</h2>
          <p className="mb-3">Most balcony repairs used to mean stripping every tile. Two options can avoid that:</p>
          <ul className="space-y-3 mb-3">
            <li>
              <strong className="text-neutral-900">Aqua Pods:</strong> a drainage system for suspended balconies. It lets us reach and repair
              the waterproofing membrane without removing the tiles above, which saves a lot of cost and mess.
            </li>
            <li>
              <strong className="text-neutral-900">Waterproofing over existing surfaces:</strong> where the surface underneath is sound and
              the height allows, a membrane goes straight over what's there. If it isn't suitable, we'll say so and recommend the right approach.
            </li>
          </ul>
          <p>We'll assess your balcony and tell you which one suits it.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-neutral-900 mb-3">New balconies and full re-dos</h2>
          <p>
            For new builds, or when a balcony needs a full strip-out, we lay a new AS3740-compliant membrane, seal every joint and drain,
            and can tile it afterwards.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-neutral-900 mb-4">How it works</h2>
          <ol className="space-y-3">
            {STEPS.map((s, i) => (
              <li key={s.t} className="flex gap-3">
                <span className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: AQUA }}>
                  {i + 1}
                </span>
                <span>
                  <strong className="text-neutral-900">{s.t}:</strong> {s.d}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {review && (
          <section>
            <h2 className="font-serif text-2xl font-bold text-neutral-900 mb-4">What our clients say</h2>
            <blockquote className="rounded-2xl border border-neutral-200 p-5 bg-neutral-50">
              <p>"{review.text}"</p>
              <footer className="mt-3 text-sm font-semibold text-neutral-900">
                {review.name}, {review.suburb}
              </footer>
            </blockquote>
          </section>
        )}

        {bayside && mordialloc?.photos?.[0] && (
          <section>
            <h2 className="font-serif text-2xl font-bold text-neutral-900 mb-4">Recent balcony jobs</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <Photo
                id={mordialloc.photos[0].id}
                alt={`${mordialloc.photos[0].caption}, ${mordialloc.place}`}
                caption={`${mordialloc.photos[0].caption}, ${mordialloc.place}`}
                to={`/projects/${mordialloc.slug}`}
              />
              <Photo id={bayside.id} alt={`${bayside.caption}, ${bayside.place}`} caption={`${bayside.caption}, ${bayside.place}`} to={`/projects/${bayside.slug}`} />
            </div>
          </section>
        )}

        <section>
          <h2 className="font-serif text-2xl font-bold text-neutral-900 mb-4">Questions</h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-xl border border-neutral-200 bg-neutral-50">
                <summary className="flex items-center justify-between gap-4 px-4 py-3.5 cursor-pointer font-semibold text-neutral-900 list-none">
                  {f.q}
                  <ChevronDown className="w-4 h-4 flex-shrink-0 transition-transform group-open:rotate-180" style={{ color: AQUA }} />
                </summary>
                <p className="px-4 pb-4">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-2xl p-6 text-white text-center" style={{ background: "linear-gradient(135deg, #074955 0%, #0a8fa6 100%)" }}>
          <h2 className="font-serif text-2xl font-bold mb-4">Worried about your balcony? Book a free inspection.</h2>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <CallButton light />
            <a href="#contact" className="inline-flex items-center justify-center gap-2 font-semibold text-base px-6 py-3.5 rounded-xl border border-white/60 hover:bg-white/10 transition-colors">
              <Mail className="w-5 h-5" />
              Get a free quote
            </a>
          </div>
          <p className="mt-5 text-sm text-white/90">
            Aquatight is the waterproofing division of Cherry Builds, a VBA-licensed builder, so if the leak has damaged anything else, one team
            can fix the lot.
          </p>
        </section>
      </div>
    </div>
  );
}
