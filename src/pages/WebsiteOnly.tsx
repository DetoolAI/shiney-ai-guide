import { useRef, useState } from "react";
import { Check, ChevronDown, Volume2, VolumeX } from "lucide-react";
import Header from "@/components/Header";
import LandingFooter from "@/components/landing/LandingFooter";
import VideoTestimonialGrid from "@/components/landing/VideoTestimonialGrid";
import BookCallLink from "@/components/BookCallLink";
import SEO from "@/components/SEO";

const included = [
  "Custom website, up to 5 pages",
  "Looks good on a phone",
  "A contact form that emails you",
  "Hosting and maintenance included",
  "Live in 10 days. Cancel anytime.",
];

const steps = [
  { num: "01", title: "Check out — $99/mo", desc: "Secure Stripe checkout. No call, no waiting." },
  { num: "02", title: "Fill out the short form", desc: "Tell us about your business and send your logo + photos. About 5 minutes." },
  { num: "03", title: "We build it — live in 10 days", desc: "We design, build and launch your site. You don't touch a thing." },
];

const faqs = [
  { q: "What exactly do I get for $99/month?", a: "A custom-designed, mobile-friendly website (up to 5 pages) with a contact form that emails you leads, basic SEO setup, and hosting, SSL, and maintenance. We build it for you in about 10 days." },
  { q: "Is there a contract or setup fee?", a: "No contract and no setup fee. It's $99/month and you can cancel any time." },
  { q: "What do you need from me?", a: "After checkout you'll get an email with a short onboarding form: your business info, logo, a few photos, and what you want on the site. That's it." },
];

const FAQItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
      >
        {q}
        <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-6 pb-5 text-gray-500 leading-relaxed">{a}</div>}
    </div>
  );
};

const FrozenHairPreview = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !soundOn;
    video.muted = !next;
    if (next && video.paused) void video.play();
    setSoundOn(next);
  };

  return (
    <figure>
      <h3 className="text-2xl md:text-4xl font-black text-gray-900 text-center mb-2">Frozen Hair</h3>
      <p className="text-center text-gray-500 text-lg mb-5">Queens, New York</p>
      <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-lg bg-black">
        <video
          ref={videoRef}
          className="w-full aspect-video object-cover bg-black"
          autoPlay
          muted
          loop
          playsInline
          poster="/examples/frozen-hair.jpg"
          preload="metadata"
        >
          <source src="/videos/frozen-hair-preview.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="mt-4 text-center">
        <button
          type="button"
          onClick={toggleSound}
          className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white text-gray-800 text-sm font-semibold px-4 py-2 hover:bg-gray-50"
        >
          {soundOn ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          {soundOn ? "Sound off" : "Sound on"}
        </button>
      </div>
    </figure>
  );
};

const SitePreview = () => (
  <section className="py-16 md:py-20 bg-white">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto space-y-14">
        <p className="text-center text-primary font-bold tracking-wide text-sm md:text-base">Sites we built</p>
        <figure>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 text-center mb-2">Crème de la Crème Nails</h2>
          <p className="text-center text-gray-500 text-lg mb-5">New York City</p>
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-lg bg-black">
            <video
              className="w-full aspect-video bg-black"
              controls
              playsInline
              preload="metadata"
              poster="/examples/creme-walkthrough.jpg"
            >
              <source src="/videos/creme-de-la-creme-preview.mp4" type="video/mp4" />
            </video>
          </div>
        </figure>
        <FrozenHairPreview />
      </div>
    </div>
  </section>
);

const WebsiteOnly = () => (
  <div className="min-h-screen bg-white">
    <SEO
      title="Custom Business Website for $99/mo — Detool.AI"
      description="A custom-designed, mobile-friendly website built for you in 10 days. $99/month. Hosting, SSL and maintenance included. Cancel anytime."
      path="/website"
    />
    <Header />

    <section className="bg-detool-dark pt-36 pb-16 md:pt-40 md:pb-20">
      <div className="container mx-auto px-4 text-center">
        <p className="text-primary font-bold tracking-wide text-sm md:text-base mb-5">Website Only — $99/mo</p>
        <h1 className="text-4xl md:text-6xl lg:text-[4.25rem] font-black text-white leading-[1.08] max-w-4xl mx-auto mb-8">
          A Professional Website For Your Business — Built For You
        </h1>
        <ul className="max-w-md mx-auto text-left space-y-3 mb-8">
          {included.map((item) => (
            <li key={item} className="flex items-start gap-3 text-white/90 text-base md:text-lg">
              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              {item}
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-center gap-3">
          <BookCallLink
            plan="website"
            className="inline-flex items-center justify-center bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors shadow-md px-10 py-4 text-lg w-full sm:w-auto"
          >
            Get my website — $99/mo
          </BookCallLink>
          <p className="text-white/55 text-sm md:text-base">No contract. No setup fee.</p>
        </div>
      </div>
    </section>

    <SitePreview />

    <section className="py-16 md:py-20 bg-detool-cream">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 text-center mb-12">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
                <div className="text-5xl font-black text-primary/20 mb-3">{s.num}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <BookCallLink
              plan="website"
              className="inline-flex items-center justify-center bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors shadow-md px-10 py-4 text-lg w-full sm:w-auto"
            >
              Get my website — $99/mo
            </BookCallLink>
          </div>
        </div>
      </div>
    </section>

    <VideoTestimonialGrid showSeeAll />

    <section className="py-16 md:py-20 bg-detool-cream">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 text-center mb-10">Questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => <FAQItem key={f.q} q={f.q} a={f.a} />)}
          </div>
        </div>
      </div>
    </section>

    <section className="bg-detool-dark py-16 md:py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Ready for a website that looks the part?</h2>
        <p className="text-white/70 text-xl mb-8 max-w-2xl mx-auto">Checkout today. We build for 10 days. Cancel anytime.</p>
        <BookCallLink
          plan="website"
          className="inline-flex items-center justify-center bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors shadow-md px-10 py-5 text-xl"
        >
          Get my website — $99/mo
        </BookCallLink>
        <p className="text-white/55 text-sm md:text-base mt-5">No contract. No setup fee.</p>
      </div>
    </section>

    <LandingFooter plan="website" />
  </div>
);

export default WebsiteOnly;
