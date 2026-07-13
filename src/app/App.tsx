
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import {
  Menu, X, ArrowRight, Check, Star, ChevronRight,
  Instagram, Youtube, Mail, Phone, MapPin,
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";


import heroBg from "@/imports/hero-bg.png";
import imgFlexFront  from "@/imports/img4.jpg";
import imgBackMuscles from "@/imports/img1.jpg";
import imgLifestyle  from "@/imports/img3.jpg";
import imgCasual     from "@/imports/img2.jpg";
import client1Before from "@/client-images/c-1a.png";
import client1After  from "@/client-images/c-1b.png";
import client2Before from "@/client-images/c2-a.jpg";
import client2After  from "@/client-images/c2-b.jpg";
import client3Before from "@/client-images/c3-a.jpg";
import client3After  from "@/client-images/c3-b.jpg";

/* ─── helpers ─── */
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return { ref, inView };
}
function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useFadeUp();
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}>
      {children}
    </motion.div>
  );
}

/* ─── constants ─── */
const NAV_LINKS = ["Home", "Services", "About", "Pricing", "Testimonials", "Contact"];

const SERVICES_OPTIONS = [
  "Personal Training",
  "Online Coaching",
  "Nutrition Planning",
  "12-Week Transformation",
];

const PLAN_SERVICE_MAP: Record<string, string[]> = {
  Starter: ["Personal Training"],
  Elite:   ["Personal Training", "Nutrition Planning"],
  Online:  ["Online Coaching"],
};

const TESTIMONIALS = [
  { quote: "I went from feeling weak to completing my first powerlifting meet. The programming was dialed in perfectly.", name: "Arun K.", role: "Strength Program · 6 months" },
  { quote: "Finally a trainer who took my goals seriously. No gimmicks, just hard work and smart nutrition.", name: "Priya M.", role: "Fat Loss · 8 months" },
  { quote: "The online coaching format fit my schedule perfectly. Weekly check-ins kept me accountable every step.", name: "Rahul S.", role: "Online Coaching · 4 months" },
  { quote: "Changed my relationship with food and training forever. I now understand why things work, not just what to do.", name: "Deepa V.", role: "Nutrition + Training · 5 months" },
  { quote: "The programming is challenging but intelligent. No junk volume, no wasted sessions. Every rep has a purpose.", name: "Sujith M.", role: "Elite Plan · 3 months" },
  { quote: "Three months in and I achieved what two years of solo gym never could. Structure, accountability, science — it works.", name: "Karthik R.", role: "12-Week Transformation" },
  { quote: "Surya gave me the tools and mindset. 15 kg down and I've never felt stronger or more energetic in my life.", name: "Meena R.", role: "Elite Plan · 7 months" },
  { quote: "Honest, science-backed, no nonsense. Exactly what I needed after years of wrong advice from random trainers.", name: "Vikram P.", role: "Personal Training · 4 months" },
];

const GOLD = "#C9A84C";

/* ═══════════════════════════════════════════════════════════════ */
export default function App() {
  const [menuOpen, setMenuOpen]         = useState(false);
  const [scrolled, setScrolled]         = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  const pickPlan = (plan: string) => {
    setSelectedPlan(plan);
    setSelectedServices(PLAN_SERVICE_MAP[plan] ?? []);
    scrollTo("contact");
  };

  const toggleService = (s: string) =>
    setSelectedServices(prev =>
      prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent! Surya will be in touch within 24 hours.");
    setForm({ name: "", email: "", phone: "", message: "" });
    setSelectedServices([]);
    setSelectedPlan(null);
  };

  /* marquee: duplicate for seamless loop */
  const marqueeDual = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <div className="bg-white text-[#0a0a0a] overflow-x-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-track { animation: marquee 38s linear infinite; }
        .marquee-track:hover { animation-play-state: paused; }
      `}</style>

      {/* ══ NAV ══ */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-200 shadow-sm py-4">
        <div className="max-w-6xl mx-auto px-5 md:px-10 flex items-center justify-between">
          <button onClick={() => scrollTo("home")}
            className="text-lg font-black uppercase tracking-[0.1em]"
            style={{ fontFamily: "'Outfit', sans-serif" }}>
            SURYA
          </button>

          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(link => (
              <button key={link} onClick={() => scrollTo(link.toLowerCase())}
                className="text-[0.72rem] uppercase tracking-[0.14em] text-neutral-600 hover:text-black transition-colors"
                style={{ fontFamily: "'Outfit', sans-serif" }}>
                {link}
              </button>
            ))}
          </nav>

          <button onClick={() => scrollTo("contact")}
            className="hidden md:inline-flex items-center gap-2 bg-black text-white text-[0.72rem] uppercase tracking-[0.14em] px-5 py-2.5 hover:bg-neutral-800 transition-colors"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
            Book Now <ArrowRight size={12} />
          </button>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-t border-black/[0.06] px-6 py-6 flex flex-col gap-5">
            {NAV_LINKS.map(link => (
              <button key={link} onClick={() => scrollTo(link.toLowerCase())}
                className="text-left text-sm uppercase tracking-[0.14em] text-neutral-500 hover:text-black transition-colors"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                {link}
              </button>
            ))}
            <button onClick={() => scrollTo("contact")}
              className="bg-black text-white text-sm uppercase tracking-[0.14em] py-3 text-center"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Book Now
            </button>
          </motion.div>
        )}
      </header>

     {/* ══ HERO ══ */}
<section
  id="home"
  className="relative min-h-screen flex flex-col md:flex-row items-center overflow-hidden"
>
  {/* Desktop Background */}
  <div
    className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: `url(${heroBg})`,
    }}
  />

  {/* Optional Overlay (Desktop Only) */}
  <div className="hidden md:block absolute inset-0 bg-black/10" />

  {/* Content */}
  <div className="relative z-10 flex flex-col md:flex-row items-center w-full max-w-7xl mx-auto">

    {/* Mobile Image */}
    <div className="block md:hidden w-full pt-24 px-6">
      <ImageWithFallback
        src={imgFlexFront}
        alt="Surya"
        className="w-full h-[420px] object-cover rounded-3xl"
      />
    </div>

    {/* Left Text */}
    <div className="flex-1 flex flex-col justify-center px-6 md:px-14 lg:px-20 py-12 md:py-10">

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        <div className="inline-flex items-center gap-2 mb-6">
          <div className="w-8 h-px bg-black/30" />
          <p
            className="text-[0.65rem] uppercase tracking-[0.18em] text-neutral-700 md:text-white/80"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Certified Personal Trainer
          </p>
        </div>

        <h1
  className="text-[3rem] sm:text-[4.2rem] md:text-[4.8rem] lg:text-[5.4rem] font-black leading-[0.95] uppercase tracking-tight mb-6 text-black md:text-white"
>
          FORGE
          <br />
          <span className="text-neutral-500 md:text-white/70">YOUR</span>
          <br />
          BEST
          <br />
          SELF.
        </h1>

        <p className="text-base sm:text-lg md:text-base lg:text-lg leading-8 font-medium text-neutral-800 md:text-white/90 max-w-[22rem] sm:max-w-[26rem] md:max-w-xl mb-8">
          Science-backed training. Real results. No shortcuts — just a proven
          method to reshape your body and strengthen your mind.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => scrollTo("contact")}
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 uppercase tracking-[0.14em] text-xs hover:bg-neutral-800 transition"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Book a Session
            <ArrowRight size={12} />
          </button>

          <button
            onClick={() => scrollTo("services")}
            className="text-xs uppercase tracking-[0.14em] text-black md:text-white hover:text-neutral-700 md:hover:text-white underline underline-offset-4"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            View Services
          </button>
        </div>

      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="mt-12 grid grid-cols-3 gap-6 border-t border-black/10 pt-7 max-w-xl"
      >
        {[
          { n: "200+", l: "Clients" },
          { n: "5+", l: "Years" },
          { n: "98%", l: "Satisfaction" },
        ].map(({ n, l }) => (
          <div key={l}>
            <p
              className="text-3xl font-black"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                color: GOLD,
              }}
            >
              {n}
            </p>

            <p
              className="text-[0.62rem] uppercase tracking-[0.14em] text-neutral-600 md:text-white/70"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              {l}
            </p>
          </div>
        ))}
      </motion.div>

    </div>

  </div>
</section>

      {/* ══ SERVICES ══ */}
      <section id="services" className="py-24 px-6 md:px-14 lg:px-20 max-w-6xl mx-auto">
        <FadeUp>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-5 h-px bg-black/30" />
            <p className="text-[0.65rem] uppercase tracking-[0.18em] text-neutral-700"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>What I Offer</p>
          </div>
          <h2 className="text-[2.8rem] md:text-[4rem] font-black uppercase leading-[0.9] tracking-tight mb-14"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>SERVICES</h2>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/[0.06]">
          {[
            { num: "01", title: "Personal Training", desc: "One-on-one sessions tailored to your body type, goals, and schedule. Progressive overload built into every plan.", tags: ["Strength", "Hypertrophy", "Mobility"] },
            { num: "02", title: "Online Coaching", desc: "Remote training with weekly check-ins, form feedback via video, and 24/7 messaging support.", tags: ["Flexible", "Tracked", "Adaptive"] },
            { num: "03", title: "Nutrition Planning", desc: "Custom meal structures — not rigid diets — designed around your lifestyle and body composition goals.", tags: ["Macros", "Meal Prep", "Sustainable"] },
            { num: "04", title: "Transformation Programs", desc: "12-week structured programs designed for measurable, visible results with weekly milestone tracking.", tags: ["12 Weeks", "Progress Tracked", "Guaranteed"] },
          ].map(({ num, title, desc, tags }, i) => (
            <FadeUp key={title} delay={i * 0.07}>
              <div className="bg-white p-8 md:p-10 hover:bg-neutral-50 transition-colors h-full">
                <p className="text-[0.62rem] uppercase tracking-[0.18em] text-neutral-300 mb-5"
                  style={{ fontFamily: "'Outfit', sans-serif" }}>{num}</p>
                <h3 className="text-[1.5rem] font-black uppercase leading-tight mb-3"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{title}</h3>
                <p className="text-[17px] md:text-base leading-8 text-neutral-700 mb-6 max-w-md">
  {desc}
</p>
                <div className="flex flex-wrap gap-2">
                  {tags.map(t => (
                    <span key={t} className="text-[0.6rem] uppercase tracking-[0.14em] text-neutral-800 border border-black/10 px-3 py-1"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{t}</span>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Services visual — back muscles with bold text, better treatment */}
        <FadeUp delay={0.15}>
          <div className="mt-px relative overflow-hidden h-56 md:h-72 bg-neutral-900">
            <ImageWithFallback src={imgBackMuscles} alt="Surya – muscular back"
              className="w-full h-full object-cover object-center opacity-40" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
              <p className="text-[0.62rem] uppercase tracking-[0.22em] text-white/50 mb-3"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>The Method</p>
              <p className="text-[2.2rem] md:text-[3.5rem] font-black uppercase leading-tight tracking-tight"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                STRENGTH · DISCIPLINE · RESULTS
              </p>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ══ CLIENT STORIES ══ */}
      <section id="client stories" className="py-24 bg-[#fafaf9]">
        <div className="px-6 md:px-14 lg:px-20 max-w-6xl mx-auto">
          <FadeUp>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-5 h-px bg-black/30" />
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-neutral-700"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Real People, Real Results</p>
            </div>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <h2 className="text-[2.8rem] md:text-[4rem] font-black uppercase leading-[0.9] tracking-tight"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>CLIENT<br />STORIES</h2>
              <p className="text-neutral-500 text-sm max-w-[30ch] mt-4 md:mt-0 leading-relaxed">
                Every transformation starts with a decision. Here are a few of theirs.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Arun K.", result: "+18 kg Muscle", duration: "6 Months", quote: "From feeling weak to completing my first powerlifting meet. The programming was dialed in perfectly.", before: client1Before, after: client1After },
              { name: "Priya M.", result: "−22 kg Fat", duration: "8 Months", quote: "A trainer who took my goals seriously. No gimmicks, just hard work and smart nutrition guidance.", before: client2Before, after: client2After },
              { name: "Rahul S.", result: "Full Recomp", duration: "4 Months", quote: "Online coaching fit my schedule perfectly. Weekly check-ins kept me accountable every single step.", before: client3Before, after: client3After },
            ].map(({ name, result, duration, quote, before, after }, i) => (
              <FadeUp key={name} delay={i * 0.09}>
                <div className="bg-white border border-black/[0.07] overflow-hidden flex flex-col">
                  <div className="grid grid-cols-2 h-44 bg-neutral-100">
                    <div className="relative overflow-hidden border-r border-white/60">
                      <ImageWithFallback src={before} alt={`${name} before`} className="w-full h-full object-cover" />
                      <span className="absolute top-2 left-2 text-[0.55rem] uppercase tracking-widest bg-black/70 text-white px-2 py-0.5"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Before</span>
                    </div>
                    <div className="relative overflow-hidden">
                      <ImageWithFallback src={after} alt={`${name} after`} className="w-full h-full object-cover" />
                      <span className="absolute top-2 left-2 text-[0.55rem] uppercase tracking-widest bg-black/70 text-white px-2 py-0.5"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>After</span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, j) => <Star key={j} size={11} style={{ fill: "#FBBF24", color: "#FBBF24" }} />)}
                    </div>
                    <p className="text-neutral-600 text-sm leading-relaxed flex-1 mb-5 italic">"{quote}"</p>
                    <div className="border-t border-black/[0.06] pt-4 flex items-end justify-between">
                      <div>
                        <p className="text-sm font-semibold">{name}</p>
                        <p className="text-[0.62rem] text-neutral-400 uppercase tracking-[0.12em] mt-0.5"
                          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{duration}</p>
                      </div>
                      <p className="text-[0.65rem] uppercase tracking-[0.1em] font-bold text-black border border-black px-2.5 py-1"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{result}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══ ABOUT ══ */}
      <section id="about" className="py-24">
        <div className="max-w-6xl mx-auto px-6 md:px-14 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            <FadeUp>
              <div className="relative">
                <div className="w-full aspect-[3/4] bg-neutral-100 overflow-hidden">
                  <ImageWithFallback src={imgCasual} alt="Surya – trainer portrait"
                    className="w-full h-full object-cover object-top" />
                </div>
                <div className="absolute bottom-8 right-0 translate-x-4 bg-white border border-black/[0.08] px-5 py-4 shadow-sm">
                  <p className="text-[2.2rem] font-black leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif", color: GOLD }}>5+</p>
                  <p className="text-[0.62rem] uppercase tracking-[0.14em] text-neutral-400 mt-1"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Years Training</p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-5 h-px bg-black/30" />
                <p className="text-[0.65rem] uppercase tracking-[0.18em] text-neutral-700"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>About Me</p>
              </div>
              <h2 className="text-[2.8rem] md:text-[3.5rem] font-black uppercase leading-[0.9] tracking-tight mb-6"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                HI, I'M<br />SURYA.
              </h2>
              <p className="text-neutral-800 text-sm leading-relaxed mb-4">
                I started training at 17 with no equipment, no gym, and no mentor — just a relentless drive to understand how the body works. What began as a personal obsession became a calling.
              </p>
              <p className="text-neutral-800 text-sm leading-relaxed mb-7">
                Today I work with clients across all fitness levels — from complete beginners to competitive athletes — using evidence-based methods, honest feedback, and a zero-excuse culture that gets real results.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Certified in Strength & Conditioning",
                  "Precision Nutrition Level 1 Coach",
                  "200+ successful transformations",
                  "Calisthenics & weight training specialist",
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-sm text-neutral-800">
                    <Check size={13} className="mt-0.5 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              <button onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 border border-black text-[0.72rem] uppercase tracking-[0.14em] px-6 py-3 hover:bg-black hover:text-white transition-all duration-200"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                Work With Me <ChevronRight size={12} />
              </button>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ══ PRICING ══ */}
      <section id="pricing" className="py-24 bg-[#fafaf9]">
        <div className="max-w-6xl mx-auto px-6 md:px-14 lg:px-20">
          <FadeUp>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-5 h-px bg-black/30" />
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-neutral-700"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Simple & Transparent</p>
            </div>
            <h2 className="text-[2.8rem] md:text-[4rem] font-black uppercase leading-[0.9] tracking-tight mb-14"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>PRICING</h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                tier: "Starter", price: "₹4,999", per: "/month",
                desc: "For beginners who need structure and guidance to begin their journey.",
                features: ["8 sessions/month", "Basic nutrition guide", "Email support", "Progress tracking"],
                cta: "Get Started", highlight: false,
              },
              {
                tier: "Elite", price: "₹8,999", per: "/month",
                desc: "Most popular. Intensive coaching with full accountability and nutrition.",
                features: ["16 sessions/month", "Custom meal plan", "WhatsApp support", "Weekly video review", "Supplement guide"],
                cta: "Join Elite", highlight: true,
              },
              {
                tier: "Online", price: "₹2,499", per: "/month",
                desc: "Train anywhere. Remote coaching for those who prefer flexibility.",
                features: ["Custom program", "Weekly check-ins", "Form video review", "Nutrition framework"],
                cta: "Train Online", highlight: false,
              },
            ].map(({ tier, price, per, desc, features, cta, highlight }, i) => (
              <FadeUp key={tier} delay={i * 0.08}>
                <div className={`relative flex flex-col h-full border p-8 ${highlight ? "bg-black text-white border-black" : "bg-white border-black/[0.07]"}`}>
                  {highlight && (
                    <div className="absolute -top-3 left-8">
                      <span className="bg-white text-black text-[0.6rem] uppercase tracking-[0.12em] px-3 py-1"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Most Popular</span>
                    </div>
                  )}
                  <p className={`text-[0.62rem] uppercase tracking-[0.16em] mb-4 ${highlight ? "text-white/50" : "text-neutral-400"}`}
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{tier}</p>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-[2.6rem] font-black leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif", color: highlight ? "#C9A84C" : GOLD }}>{price}</span>
                    <span className={`text-sm ${highlight ? "text-white/40" : "text-neutral-400"}`}>{per}</span>
                  </div>
                  <p className={`text-sm leading-relaxed mb-6 ${highlight ? "text-white/65" : "text-neutral-500"}`}>{desc}</p>
                  <ul className="space-y-3 flex-1 mb-7">
                    {features.map(f => (
                      <li key={f} className={`flex items-center gap-3 text-sm ${highlight ? "text-white/75" : "text-neutral-600"}`}>
                        <Check size={12} className="shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => pickPlan(tier)}
                    className={`w-full text-[0.72rem] uppercase tracking-[0.14em] py-3 transition-all duration-200 ${highlight ? "bg-white text-black hover:bg-neutral-100" : "border border-black text-black hover:bg-black hover:text-white"}`}
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                    {cta}
                  </button>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS (marquee) ══ */}
      <section id="testimonials" className="py-24 overflow-hidden">
        <div className="px-6 md:px-14 lg:px-20 max-w-6xl mx-auto mb-12">
          <FadeUp>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-5 h-px bg-black/30" />
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-neutral-700"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Words From Clients</p>
            </div>
            <h2 className="text-[2.8rem] md:text-[4rem] font-black uppercase leading-[0.9] tracking-tight"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>TESTIMONIALS</h2>
          </FadeUp>
        </div>

        {/* Marquee row */}
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex marquee-track" style={{ width: "max-content" }}>
            {marqueeDual.map(({ quote, name, role }, i) => (
              <div key={i} className="w-72 md:w-80 shrink-0 mx-3 bg-white border border-black/[0.07] p-6 flex flex-col">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={11} style={{ fill: "#FBBF24", color: "#FBBF24" }} />)}
                </div>
                <p className="text-neutral-600 text-sm leading-relaxed italic flex-1 mb-5">"{quote}"</p>
                <div className="border-t border-black/[0.05] pt-4">
                  <p className="text-sm font-semibold">{name}</p>
                  <p className="text-[0.62rem] text-neutral-400 uppercase tracking-[0.1em] mt-0.5"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ LIFESTYLE BANNER (BMW image — face visible) ══ */}
      <FadeUp>
        <div className="relative h-72 md:h-[26rem] overflow-hidden bg-neutral-900">
          <ImageWithFallback src={imgLifestyle} alt="Surya – lifestyle"
            className="w-full h-full object-cover object-top opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-20">
            <p className="text-[0.62rem] uppercase tracking-[0.2em] text-white/50 mb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Ready to transform?</p>
            <h2 className="text-[2.5rem] md:text-[4rem] font-black uppercase leading-[0.88] text-white tracking-tight mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              THE DECISION<br />IS YOURS.
            </h2>
            <button onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 bg-white text-black text-[0.72rem] uppercase tracking-[0.14em] px-7 py-3.5 hover:bg-neutral-100 transition-colors w-fit"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Start Today <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </FadeUp>

      {/* ══ CONTACT ══ */}
      <section id="contact" className="py-24">
        <div className="max-w-6xl mx-auto px-6 md:px-14 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Info */}
            <FadeUp>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-5 h-px bg-black/30" />
                <p className="text-[0.65rem] uppercase tracking-[0.18em] text-neutral-600"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Let's Talk</p>
              </div>
              <h2 className="text-[2.8rem] md:text-[3.8rem] font-black uppercase leading-[0.9] tracking-tight mb-7"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>GET IN<br />TOUCH</h2>
              <p className="text-neutral-700 text-sm leading-relaxed mb-8 max-w-[28ch]">
                Ready to start? Fill in the form or reach out directly. I respond within 24 hours.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  { icon: <Mail size={14} />, label: "surya@trainer.in" },
                  { icon: <Phone size={14} />, label: "+91 98765 43210" },
                  { icon: <MapPin size={14} />, label: "Pondicherry, India" },
                ].map(({ icon, label }) => (
                  <div key={label} className="flex items-center gap-3 text-sm text-neutral-600">
                    <span className="text-neutral-400">{icon}</span> {label}
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                {[{ icon: <Instagram size={15} />, label: "Instagram" }, { icon: <Youtube size={15} />, label: "YouTube" }].map(({ icon, label }) => (
                  <button key={label}
                    className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.12em] text-neutral-800 hover:text-black border border-black/10 hover:border-black/30 px-4 py-2 transition-all"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                    {icon} {label}
                  </button>
                ))}
              </div>
            </FadeUp>

            {/* Form */}
            <FadeUp delay={0.1}>
              {selectedPlan && (
                <div className="mb-5 flex items-center gap-3 bg-[#fafaf9] border border-black/[0.07] px-4 py-3">
                  <Check size={13} />
                  <p className="text-sm">
                    <span className="font-semibold">{selectedPlan} Plan</span>
                    <span className="text-neutral-500"> auto-selected below.</span>
                  </p>
                  <button onClick={() => { setSelectedPlan(null); setSelectedServices([]); }}
                    className="ml-auto text-neutral-400 hover:text-black"><X size={14} /></button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-[0.62rem] uppercase tracking-[0.14em] text-neutral-600 mb-1.5"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Full Name</label>
                  <input type="text" required value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full border border-black/10 bg-white px-4 py-3 text-sm placeholder-neutral-400 focus:outline-none focus:border-black/30 transition-colors" />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[0.62rem] uppercase tracking-[0.14em] text-neutral-600 mb-1.5"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Email Address</label>
                  <input type="email" required value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full border border-black/10 bg-white px-4 py-3 text-sm placeholder-neutral-400 focus:outline-none focus:border-black/30 transition-colors" />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-[0.62rem] uppercase tracking-[0.14em] text-neutral-600 mb-1.5"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Contact Number</label>
                  <input type="tel" value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 00000 00000"
                    className="w-full border border-black/10 bg-white px-4 py-3 text-sm placeholder-neutral-400 focus:outline-none focus:border-black/30 transition-colors" />
                </div>

                {/* Services — multi-select checkboxes */}
                <div>
                  <label className="block text-[0.62rem] uppercase tracking-[0.14em] text-neutral-600 mb-2.5"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Services Interested In</label>
                  <div className="grid grid-cols-2 gap-2">
                    {SERVICES_OPTIONS.map(s => {
                      const active = selectedServices.includes(s);
                      return (
                        <button type="button" key={s} onClick={() => toggleService(s)}
                          className={`flex items-center gap-2 text-left px-3 py-2.5 border text-xs transition-all duration-150 ${
                            active ? "border-black bg-black text-white" : "border-black/10 text-neutral-600 hover:border-black/30"
                          }`}>
                          <div className={`w-3.5 h-3.5 border flex items-center justify-center shrink-0 ${active ? "border-white" : "border-neutral-300"}`}>
                            {active && <Check size={9} className="text-white" />}
                          </div>
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[0.62rem] uppercase tracking-[0.14em] text-neutral-700 mb-1.5"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Message</label>
                  <textarea rows={4} value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your goals and current fitness level..."
                    className="w-full border border-black/10 bg-white px-4 py-3 text-sm placeholder-neutral-500 focus:outline-none focus:border-black/30 transition-colors resize-none" />
                </div>

                <button type="submit"
                  className="w-full bg-black text-white text-[0.72rem] uppercase tracking-[0.14em] py-4 hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Send Message <ArrowRight size={12} />
                </button>
              </form>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ══ FOOTER — dark ══ */}
      <footer className="bg-[#0e0e0e] text-white pt-16 pb-10 px-6 md:px-14 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
            {/* Brand */}
            <div className="md:col-span-2">
              <p className="text-2xl font-black uppercase tracking-[0.1em] mb-4"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>SURYA</p>
              <p className="text-neutral-400 text-sm leading-relaxed max-w-[32ch] mb-6">
                Certified personal trainer helping you build strength, discipline, and the best version of yourself — one rep at a time.
              </p>
              <div className="flex gap-3">
                {[{ icon: <Instagram size={15} />, label: "Instagram" }, { icon: <Youtube size={15} />, label: "YouTube" }].map(({ icon, label }) => (
                  <button key={label}
                    className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.12em] text-neutral-500 hover:text-white border border-white/10 hover:border-white/30 px-3 py-2 transition-all"
                    style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {icon} {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.18em] text-neutral-500 mb-5"
                style={{ fontFamily: "'Outfit', sans-serif" }}>Navigate</p>
              <ul className="space-y-3">
                {NAV_LINKS.map(link => (
                  <li key={link}>
                    <button onClick={() => scrollTo(link.toLowerCase())}
                      className="text-[0.8rem] text-neutral-400 hover:text-white transition-colors uppercase tracking-[0.1em]"
                      style={{ fontFamily: "'Outfit', sans-serif" }}>
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.18em] text-neutral-500 mb-5"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Contact</p>
              <div className="space-y-3">
                {[
                  { icon: <Mail size={13} />, val: "surya@trainer.in" },
                  { icon: <Phone size={13} />, val: "+91 98765 43210" },
                  { icon: <MapPin size={13} />, val: "Pondicherry, India" },
                ].map(({ icon, val }) => (
                  <div key={val} className="flex items-center gap-2.5 text-[0.8rem] text-neutral-400">
                    <span className="text-neutral-600">{icon}</span> {val}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.07] pt-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <p className="text-[0.65rem] text-neutral-600 uppercase tracking-[0.12em]"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              © 2024 Surya — Personal Trainer. All rights reserved.
            </p>
            <p className="text-[0.65rem] text-neutral-600 uppercase tracking-[0.12em]"
              style={{ fontFamily: "'Outfit', sans-serif" }}>
              Pondicherry, India
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}