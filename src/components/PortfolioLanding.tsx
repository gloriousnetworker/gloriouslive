"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  FiArrowRight,
  FiBriefcase,
  FiCheck,
  FiCode,
  FiExternalLink,
  FiGithub,
  FiGlobe,
  FiLayers,
  FiMenu,
  FiShield,
  FiTrendingUp,
  FiUsers,
  FiX,
  FiZap,
} from "react-icons/fi";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import {
  SiFirebase,
  SiNextdotjs,
  SiNodedotjs,
  SiPlaywright,
  SiPostgresql,
  SiReact,
  SiStrapi,
  SiTypescript,
} from "react-icons/si";

type Locale = "en" | "es";

const WHATSAPP_NUMBER = "2348024983733";
const LINKEDIN_URL = "https://www.linkedin.com/in/iniubong-udofot-b21984450";
const GITHUB_URL = "https://github.com/gloriousnetworker";

const COPY = {
  en: {
    nav: { expertise: "Expertise", process: "How I work", work: "Work", about: "About", contact: "Contact", resume: "Résumé", proposal: "Get a proposal" },
    hero: {
      eyebrow: "INIUBONG · PRODUCT ENGINEER & SENIOR SOFTWARE ENGINEER",
      before: "Complex product ideas,",
      accent: "shipped with clarity.",
      built: "Built from first workflow to production.",
      lead: "I design, build, test and launch production web applications across climate technology, healthcare, mobility, AI and education.",
      cta: "Get a project proposal",
      micro: "6+ YEARS · REACT · NEXT.JS · TYPESCRIPT · NODE.JS · POSTGRESQL",
    },
    problem: { eyebrow: "THE VALUE", title: "More than polished screens.", accent: "Products that hold up in production." },
    engine: { eyebrow: "THE DELIVERY ENGINE", title: "Every requirement moves", accent: "through one connected system.", body: "Discovery, architecture, interface delivery, data integration and validation stay connected from the first conversation to production." },
    atWork: { eyebrow: "INIUBONG AT WORK", title: "A senior builder who knows", accent: "how products actually ship.", body: "Clear ownership, visible progress and engineering decisions tied to the product outcome—not activity for its own sake." },
    work: { eyebrow: "SELECTED WORK", title: "Built across", accent: "real operational complexity.", note: "Selected production and pre-launch systems. Claims reflect the supplied project record." },
    proposal: { eyebrow: "PROJECT BRIEF", title: "Your project direction,", accent: "before the first call.", body: "Choose what you are building and the stage you are at. I will use the context to start a focused conversation on WhatsApp or LinkedIn." },
    faq: { eyebrow: "FAQ", title: "Questions before", accent: "we build together." },
    close: { eyebrow: "FROM IDEA TO PRODUCTION", before: "Your product,", accent: "properly shipped.", body: "Bring the product challenge. I will help turn it into a clear, testable and production-ready digital system.", cta: "Get a project proposal" },
  },
  es: {
    nav: { expertise: "Experiencia", process: "Cómo trabajo", work: "Proyectos", about: "Sobre mí", contact: "Contacto", resume: "Currículum", proposal: "Solicitar propuesta" },
    hero: {
      eyebrow: "INIUBONG · INGENIERO DE PRODUCTO Y SOFTWARE SENIOR",
      before: "Ideas de producto complejas,",
      accent: "lanzadas con claridad.",
      built: "Desde el primer flujo hasta producción.",
      lead: "Diseño, desarrollo, pruebo y lanzo aplicaciones web para tecnología climática, salud, movilidad, IA y educación.",
      cta: "Solicitar propuesta",
      micro: "6+ AÑOS · REACT · NEXT.JS · TYPESCRIPT · NODE.JS · POSTGRESQL",
    },
    problem: { eyebrow: "EL VALOR", title: "Más que pantallas elegantes.", accent: "Productos sólidos en producción." },
    engine: { eyebrow: "EL SISTEMA DE ENTREGA", title: "Cada requisito avanza", accent: "en un sistema conectado.", body: "Descubrimiento, arquitectura, interfaces, integración de datos y validación permanecen conectados hasta producción." },
    atWork: { eyebrow: "INIUBONG EN ACCIÓN", title: "Un constructor senior que sabe", accent: "cómo lanzar productos.", body: "Responsabilidad clara, progreso visible y decisiones técnicas conectadas al resultado del producto." },
    work: { eyebrow: "TRABAJO SELECCIONADO", title: "Construido para", accent: "complejidad operativa real.", note: "Sistemas en producción y prelanzamiento seleccionados del historial de proyectos." },
    proposal: { eyebrow: "RESUMEN DEL PROYECTO", title: "La dirección del proyecto,", accent: "antes de la primera llamada.", body: "Selecciona lo que quieres construir y tu etapa actual. Usaré el contexto para iniciar una conversación enfocada." },
    faq: { eyebrow: "PREGUNTAS", title: "Antes de", accent: "construir juntos." },
    close: { eyebrow: "DE LA IDEA A PRODUCCIÓN", before: "Tu producto,", accent: "bien lanzado.", body: "Trae el reto. Lo convertiremos en un sistema digital claro, comprobable y listo para producción.", cta: "Solicitar propuesta" },
  },
} as const;

const PANELS = [
  {
    key: "hospital",
    label: ["Rocks & Gardens HMS", "Sistema hospitalario"],
    phrase: ["operational platforms", "plataformas operativas"],
    overview: "A connected hospital management system for clinical, financial and operational work across the clinic.",
    image: "/work/product-hospital-frontend.png",
    live: "https://rocks-n-gardens-clinics-hms.vercel.app",
    repo: "https://github.com/gloriousnetworker/rocks-n-gardens-clinics-hms-prototype",
    bullets: ["Clinical and patient workflows", "Laboratory, pharmacy and inventory", "Billing, reporting and role controls"],
  },
  {
    key: "confluence",
    label: ["Confluence Ride", "Confluence Ride"],
    phrase: ["mobility ecosystems", "ecosistemas de movilidad"],
    overview: "A five-application mobility platform connecting riders, drivers, operations, mobile and a TypeScript API.",
    image: "/work/product-confluence-live.png",
    live: "https://confluence-rider.vercel.app",
    repo: "https://github.com/gloriousnetworker/confluence-rider-website",
    bullets: ["Rider and driver experiences", "KYC, booking and trip operations", "Safety, payments and administration"],
  },
  {
    key: "ride-with-me",
    label: ["Ride With Me", "Ride With Me"],
    phrase: ["controlled ride booking", "reservas de viajes controladas"],
    overview: "A mobile-first pilot for guest booking, controlled driver matching, counteroffers and protected settlement.",
    image: "/work/ride-with-me-overview.svg",
    live: null,
    repo: "https://github.com/gloriousnetworker/confluence-rider-server",
    bullets: ["Route and fare estimates", "Driver availability and counteroffers", "Dispatch, tracking and settlement"],
  },
  {
    key: "dcarbon",
    label: ["DCarbon Platform", "Plataforma DCarbon"],
    phrase: ["climate infrastructure", "infraestructura climática"],
    overview: "A solar REC ecosystem serving property owners, installers, finance partners, buyers and platform operators.",
    image: "/work/product-dcarbon-live.png",
    live: "https://dcarbon-website-redesign.vercel.app",
    repo: "https://github.com/gloriousnetworker/dcarbon-website-redesign",
    bullets: ["Multi-audience product journeys", "Administration and content operations", "Proposal-led conversion flows"],
  },
  {
    key: "corpers-connect",
    label: ["Corpers Connect", "Corpers Connect"],
    phrase: ["digital communities", "comunidades digitales"],
    overview: "An all-in-one community platform for Nigerian corps members to connect, trade and navigate service year.",
    image: "/work/product-corpers-connect-live.png",
    live: "https://corpersconnect.vercel.app",
    repo: "https://github.com/gloriousnetworker/corpers-connect-website",
    bullets: ["Community posts and messaging", "Marketplace and opportunities", "Web, mobile and administration"],
  },
] as const;

const METRICS = [
  { value: "6+", label: "Years building production applications", icon: FiTrendingUp },
  { value: "4", label: "Connected DCarbon applications delivered", icon: FiLayers },
  { value: "5", label: "Applications in one mobility ecosystem", icon: FiZap },
  { value: "20+", label: "Projects shipped across multiple industries", icon: FiBriefcase },
];

const WORK = [
  {
    number: "01",
    tag: "CLIMATE TECHNOLOGY",
    title: "DCarbon Platform",
    text: "A solar REC platform that turns complex energy workflows into a clear commercial experience for property owners, installers, finance partners and buyers.",
    image: "/work/product-dcarbon-live.png",
    href: "https://dcarbon-website-redesign.vercel.app/",
    meta: "4 connected applications",
    capabilities: ["Multi-audience product journeys", "Admin and content operations", "Proposal-led conversion flows"],
    stack: ["Next.js", "TypeScript", "Strapi"],
    accent: "#ffe39a",
    deep: "#073c38",
    surface: "#dff1e9",
  },
  {
    number: "02",
    tag: "HEALTHCARE OPERATIONS",
    title: "Rocks & Gardens Clinics HMS",
    text: "A clinic command centre connecting reception, patient care, laboratory, pharmacy, billing, inventory, reporting and staff operations.",
    image: "/work/product-hospital-frontend.png",
    href: "https://rocks-n-gardens-clinics-hms.vercel.app",
    meta: "Production client system",
    capabilities: ["Role-aware clinical workflows", "Live operational visibility", "Billing and inventory coordination"],
    stack: ["React", "TypeScript", "PostgreSQL"],
    accent: "#6ee7c8",
    deep: "#114b41",
    surface: "#e7f6f1",
  },
  {
    number: "03",
    tag: "MOBILITY",
    title: "Confluence Ride",
    text: "A locally grounded mobility ecosystem spanning rider and driver experiences, operations, public web, mobile applications and a TypeScript API.",
    image: "/work/product-confluence-live.png",
    href: "https://confluence-rider.vercel.app",
    meta: "Five-application ecosystem",
    capabilities: ["Rider and driver journeys", "Operations and safety tooling", "Web, mobile and API delivery"],
    stack: ["React", "Node.js", "TypeScript"],
    accent: "#f9b928",
    deep: "#102f2a",
    surface: "#fff1c5",
  },
];

const STACK = [
  { name: "React", Icon: SiReact, color: "#61dafb" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#f8f8f8" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#68a063" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#66a5d9" },
  { name: "Playwright", Icon: SiPlaywright, color: "#45ba4b" },
  { name: "Strapi", Icon: SiStrapi, color: "#8e75ff" },
  { name: "Firebase", Icon: SiFirebase, color: "#ffca28" },
];

const FAQ = [
  ["What kind of work do you take on?", "Product engineering, frontend architecture, full-stack delivery, technical recovery work, dashboards, admin systems and AI-enabled workflows."],
  ["Can you work with an existing team?", "Yes. I can own a product area, lead frontend delivery, work across design and backend teams, or take a clearly scoped product from discovery through launch."],
  ["Do you only build frontends?", "No. My strongest specialization is frontend systems, but I also deliver Node.js APIs, PostgreSQL data models, integrations, testing and deployment workflows."],
  ["How do we start?", "Choose Get a proposal, select WhatsApp or LinkedIn, and send the generated project context. I will reply with the next useful questions."],
  ["Can I review your résumé first?", "Yes. The résumé is available from the navigation and footer, alongside selected work and public GitHub projects."],
];

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: .75, delay, ease: [.22, 1, .36, 1] }} className={className}>{children}</motion.div>;
}

function ContactChoice({ open, onClose, context }: { open: boolean; onClose: () => void; context: string }) {
  const message = `Hi Iniubong, I visited your portfolio and would like to discuss ${context || "a product or engineering project"}.`;
  const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-night/75 p-5 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
        <motion.div role="dialog" aria-modal="true" aria-labelledby="contact-title" initial={{ opacity: 0, y: 20, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .98 }} transition={{ ease: [.22, 1, .36, 1] }} className="w-full max-w-[620px] rounded-[24px] border border-white/15 bg-paper p-6 shadow-[0_40px_100px_rgb(0_0_0/.45)] sm:p-9">
          <div className="flex items-start justify-between gap-5">
            <div><p className="eyebrow text-brand-dark">CHOOSE A CHANNEL</p><h2 id="contact-title" className="mt-3 text-[34px] font-normal leading-[1.08]">Let&apos;s discuss your <em className="accent-phrase">project.</em></h2></div>
            <button onClick={onClose} className="grid h-10 w-10 flex-none place-items-center rounded-full border border-line text-ink hover:bg-white" aria-label="Close"><FiX /></button>
          </div>
          <p className="mt-4 max-w-xl leading-7 text-muted">Choose where you would like to continue. WhatsApp opens a prepared message; LinkedIn opens my profile.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="problem-card rounded-[20px] border border-line bg-white p-6 shadow-card">
              <FaWhatsapp className="text-[34px] text-brand" /><strong className="mt-5 block text-xl font-medium text-ink">WhatsApp</strong><span className="mt-2 block text-sm leading-6 text-muted">Fastest for a project introduction and initial requirements.</span><span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-dark">Continue on WhatsApp <FiExternalLink /></span>
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="problem-card rounded-[20px] border border-line bg-white p-6 shadow-card">
              <FaLinkedinIn className="text-[32px] text-brand" /><strong className="mt-5 block text-xl font-medium text-ink">LinkedIn</strong><span className="mt-2 block text-sm leading-6 text-muted">Review my background and start a professional conversation.</span><span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-dark">Open LinkedIn <FiExternalLink /></span>
            </a>
          </div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  );
}

function Header({ locale, setLocale, onProposal }: { locale: Locale; setLocale: (locale: Locale) => void; onProposal: () => void }) {
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = COPY[locale].nav;
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 8); fn(); window.addEventListener("scroll", fn, { passive: true }); return () => window.removeEventListener("scroll", fn); }, []);
  const links = [[t.expertise, "#expertise"], [t.process, "#process"], [t.work, "#work"], [t.about, "#about"], [t.contact, "#contact"]] as const;
  return <header className={`sticky top-0 z-50 border-b bg-deep/95 backdrop-blur-md transition-shadow ${scrolled ? "border-white/10 shadow-[0_10px_30px_-18px_rgb(0_0_0/.6)]" : "border-white/5"}`}>
    <div className="container-x flex h-[76px] items-center justify-between gap-5">
      <button onClick={() => scrollTo("#home")} className="flex items-center gap-3 text-left" aria-label="Iniubong Udofot home"><span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/[.06] font-mono text-sm text-sun">IU</span><span className="hidden leading-tight text-white sm:block"><strong className="block font-medium">Iniubong Udofot</strong><span className="text-xs text-white/55">Product &amp; Senior Software Engineer</span></span></button>
      <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">{links.map(([label, href]) => <button key={href} onClick={() => scrollTo(href)} className="rounded-full px-3 py-2 text-[15px] text-white/80 transition hover:text-white">{label}</button>)}</nav>
      <div className="hidden items-center gap-3 lg:flex">
        <div className="flex items-center gap-1 rounded-full border border-white/15 p-1 pl-2.5"><FiGlobe className="text-white/60" />{(["es", "en"] as Locale[]).map((value) => <button key={value} onClick={() => setLocale(value)} className={`rounded-full px-2.5 py-1 font-mono text-[12px] uppercase ${locale === value ? "bg-white/15 text-white" : "text-white/55"}`}>{value}</button>)}</div>
        <a href="/resume" className="rounded-full px-3 py-2 text-[15px] text-white/80 hover:text-white">{t.resume}</a>
        <button onClick={onProposal} className="rounded-full bg-sun px-5 py-2.5 text-[15px] font-medium text-deep shadow-[0_0_24px_-6px_rgb(159_183_255/.62)] hover:bg-sun-2">{t.proposal}</button>
      </div>
      <div className="flex items-center gap-2 lg:hidden">
        <div className="flex items-center rounded-full border border-white/15 p-1">{(["es", "en"] as Locale[]).map((value) => <button key={value} onClick={() => setLocale(value)} className={`rounded-full px-2 py-1 font-mono text-[11px] uppercase ${locale === value ? "bg-white/15 text-white" : "text-white/55"}`}>{value}</button>)}</div>
        <button onClick={() => setMobile(!mobile)} className="rounded-full p-2 text-white" aria-label="Toggle menu">{mobile ? <FiX size={22} /> : <FiMenu size={22} />}</button>
      </div>
    </div>
    <AnimatePresence>{mobile && <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 bg-deep lg:hidden"><div className="container-x flex flex-col gap-1 py-4">{links.map(([label, href]) => <button key={href} onClick={() => { setMobile(false); scrollTo(href); }} className="rounded-xl px-3 py-3 text-left text-white/90 hover:bg-white/5">{label}</button>)}<div className="mt-3 grid grid-cols-2 gap-3"><a href="/resume" className="rounded-full border border-white/20 py-3 text-center text-white">{t.resume}</a><button onClick={() => { setMobile(false); onProposal(); }} className="rounded-full bg-sun py-3 font-medium text-deep">{t.proposal}</button></div></div></motion.nav>}</AnimatePresence>
  </header>;
}

function Hero({ locale, onProposal }: { locale: Locale; onProposal: (context?: string) => void }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [intro, setIntro] = useState<"checking" | "typing" | "done">("checking");
  const [typedCount, setTypedCount] = useState(0);
  const headlineRef = useRef<HTMLDivElement>(null);
  const typingStartedAtRef = useRef<number | null>(null);
  const reduce = useReducedMotion();
  const t = COPY[locale].hero;
  const panel = PANELS[active];
  const dynamicPhrase = panel.phrase[locale === "en" ? 0 : 1];
  const headlineSegments = [t.before, t.accent, t.built, `${dynamicPhrase}.`];
  const segmentEnds = headlineSegments.reduce<number[]>((ends, segment) => [...ends, (ends.at(-1) ?? 0) + segment.length], []);
  const totalHeadlineLength = segmentEnds.at(-1) ?? 0;
  const visibleSegment = (index: number) => intro === "done" ? headlineSegments[index] : headlineSegments[index].slice(0, Math.max(0, typedCount - (segmentEnds[index - 1] ?? 0)));
  const caretAfter = intro === "typing" ? Math.min(headlineSegments.length - 1, segmentEnds.findIndex((end) => typedCount < end) === -1 ? headlineSegments.length - 1 : segmentEnds.findIndex((end) => typedCount < end)) : -1;
  useEffect(() => {
    if (reduce || localStorage.getItem("iu-hero-intro-seen")) {
      setIntro("done");
      return;
    }
    setTypedCount(0);
    typingStartedAtRef.current = performance.now();
    setIntro("typing");
  }, [reduce]);
  useEffect(() => {
    if (intro !== "typing") return;
    const id = window.setInterval(() => {
      const startedAt = typingStartedAtRef.current ?? performance.now();
      const nextCount = Math.min(totalHeadlineLength, Math.floor((performance.now() - startedAt) / 22));
      setTypedCount(nextCount);
      if (nextCount >= totalHeadlineLength) {
        window.clearInterval(id);
        localStorage.setItem("iu-hero-intro-seen", "true");
        setIntro("done");
      }
    }, 45);
    return () => window.clearInterval(id);
  }, [intro, totalHeadlineLength]);
  useEffect(() => { if (!auto || reduce || intro !== "done") return; const id = setInterval(() => setActive((i) => (i + 1) % PANELS.length), 5200); return () => clearInterval(id); }, [auto, intro, reduce]);
  const open = (i: number) => { setAuto(false); setActive(i); };
  const moveSpotlight = (event: React.MouseEvent<HTMLDivElement>) => {
    const bounds = headlineRef.current?.getBoundingClientRect();
    if (!bounds || !headlineRef.current) return;
    headlineRef.current.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    headlineRef.current.style.setProperty("--my", `${event.clientY - bounds.top}px`);
  };
  return <section id="home" className="on-dark relative overflow-hidden bg-deep text-white">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_500px_at_15%_-10%,rgb(54_92_245/.34),transparent_60%),radial-gradient(900px_420px_at_95%_0%,rgb(159_183_255/.16),transparent_60%)]" />
    <div className="container-x relative pb-10 pt-12 sm:pt-16">
      <Reveal><p className="eyebrow text-white/80">{t.eyebrow}</p><div ref={headlineRef} onMouseMove={moveSpotlight} onMouseLeave={() => { headlineRef.current?.style.setProperty("--mx", "-200px"); headlineRef.current?.style.setProperty("--my", "-200px"); }} className="hero-spotlight-wrap relative mt-4 max-w-[1120px]">
        <h1 className="min-h-[3.12em] text-[40px] font-normal leading-[1.04] text-white sm:text-[58px] lg:text-[68px]" style={{ letterSpacing: "-.045em" }}>{visibleSegment(0)}{caretAfter === 0 && <span className="type-caret" />}{" "}<em className="accent-phrase">{visibleSegment(1)}{caretAfter === 1 && <span className="type-caret" />}</em><br /><span className="text-white/90">{visibleSegment(2)}{caretAfter === 2 && <span className="type-caret" />}</span>{" "}{intro === "done" ? <AnimatePresence mode="wait" initial={false}><motion.span key={`${locale}-${panel.key}`} initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(7px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)", textShadow: "0 0 28px rgba(159,183,255,.32)" }} exit={reduce ? undefined : { opacity: 0, y: -10, filter: "blur(5px)" }} transition={{ duration: reduce ? 0 : .48, ease: [.22, 1, .36, 1] }} className="inline-block text-sun">{visibleSegment(3)}</motion.span></AnimatePresence> : <span className="text-sun">{visibleSegment(3)}{caretAfter === 3 && <span className="type-caret" />}</span>}</h1>
        <div aria-hidden="true" className="hero-spotlight absolute inset-0 text-[40px] font-normal leading-[1.04] sm:text-[58px] lg:text-[68px]" style={{ letterSpacing: "-.045em" }}>{visibleSegment(0)} <em className="font-medium italic">{visibleSegment(1)}</em><br />{visibleSegment(2)} {visibleSegment(3)}</div>
      </div></Reveal>
      <div className="-mx-5 mt-7 flex gap-2 overflow-x-auto px-5 pb-1 md:hidden">{PANELS.map((p, i) => <button key={p.key} onClick={() => open(i)} className={`flex-none rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider ${i === active ? "border-sun bg-sun text-deep" : "border-white/20 text-white/75"}`}>{p.label[locale === "en" ? 0 : 1]}</button>)}</div>
      <Reveal delay={.12} className="mt-6 flex h-[440px] gap-[3px] overflow-hidden rounded-[18px] md:mt-10 lg:h-[460px]">{PANELS.map((p, i) => { const on = i === active; return <div key={p.key} onMouseEnter={() => open(i)} className={`group relative min-w-0 overflow-hidden bg-night transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${on ? "flex flex-[7]" : "hidden flex-[1] md:flex"}`}>
        <Image src={p.image} alt={`${p.label[0]} project interface`} fill priority={i < 2} sizes="(max-width:768px) 100vw, 70vw" className={`object-cover transition duration-700 ${on ? "scale-100" : "scale-110 brightness-[.45] saturate-[.5]"}`} />
        <div className={`absolute inset-0 ${on ? "bg-gradient-to-t from-night/90 via-night/10 to-night/25" : "bg-deep/45"}`} />
        {!on && <button onClick={() => open(i)} className="absolute inset-0 flex flex-col items-center justify-end gap-6 pb-6"><span className="rotate-180 text-[18px] whitespace-nowrap text-white [writing-mode:vertical-rl]">{p.label[locale === "en" ? 0 : 1]}</span><span className="grid h-10 w-10 place-items-center rounded-full border border-white/40 text-white"><FiArrowRight /></span></button>}
        {on && <><span className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-night/55 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider backdrop-blur"><span className="h-1.5 w-1.5 rounded-full bg-sun" />{p.label[locale === "en" ? 0 : 1]}</span><motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-4 left-4 right-4 max-w-[490px] rounded-2xl border border-white/15 bg-night/70 p-5 backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-auto"><p className="font-mono text-[11px] uppercase tracking-wider text-white/60">PRODUCT OVERVIEW · {p.label[0]}</p><p className="mt-3 text-sm leading-5 text-white/75">{p.overview}</p><ul className="mt-3 space-y-2">{p.bullets.map((bullet) => <li key={bullet} className="flex items-center gap-3 text-[14px] text-white/85"><span className="h-3 w-3 flex-none rounded-full border-2 border-sun/80" />{bullet}</li>)}</ul><div className="mt-5 flex items-center gap-2"><a href={p.live ?? p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-2 pl-4 pr-2 text-sm hover:bg-white/20">{p.live ? "Open live product" : "Open product code"}<span className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-deep"><FiArrowRight /></span></a>{p.live && <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.label[0]} GitHub repository`} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"><FiGithub size={18} /></a>}</div></motion.div></>}
      </div>; })}</Reveal>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center"><p className="max-w-3xl text-[17px] leading-7 text-white/75 sm:text-[19px] sm:leading-8">{t.lead}</p><button onClick={() => onProposal(panel.label[0])} className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-sun px-7 py-4 text-[17px] text-deep shadow-[0_0_40px_-8px_rgb(159_183_255/.64)] hover:bg-sun-2">{t.cta}<FiArrowRight /></button></div>
      <div className="mt-8 font-mono text-[10px] uppercase tracking-[.1em] text-white/45 sm:text-[11px]">{t.micro}</div>
    </div>
  </section>;
}

function TrustRail() {
  return <section className="overflow-hidden border-b border-line bg-[#080f22] py-6 text-white"><div className="container-x flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10"><p className="w-[170px] flex-none font-mono text-[11px] uppercase leading-5 tracking-[.08em] text-white/55">Trusted production stack</p><div className="min-w-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"><div className="animate-rail flex w-max items-center gap-4">{[...STACK, ...STACK].map(({ name, Icon, color }, i) => <span key={`${name}-${i}`} className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[.055] py-2 pl-2.5 pr-4 text-sm font-medium text-white/70 transition hover:border-white/25 hover:bg-white/10 hover:text-white"><span className="grid h-8 w-8 place-items-center rounded-full bg-white/[.08]"><Icon size={18} style={{ color }} /></span>{name}</span>)}</div></div></div></section>;
}

function CountUp({ value, run, delay }: { value: string; run: boolean; delay: number }) {
  const reduce = useReducedMotion();
  const target = Number.parseInt(value, 10);
  const suffix = value.replace(String(target), "");
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (!run) { setCurrent(0); return; }
    if (reduce) { setCurrent(target); return; }
    let frame = 0;
    const timeout = window.setTimeout(() => {
      const startedAt = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / 1050);
        setCurrent(Math.round(target * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    }, delay);
    return () => { window.clearTimeout(timeout); window.cancelAnimationFrame(frame); };
  }, [delay, reduce, run, target]);
  return <>{current}{suffix}</>;
}

function Metrics({ locale }: { locale: Locale }) {
  const t = COPY[locale].problem;
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-18% 0px -18% 0px" });
  const reduce = useReducedMotion();
  const [typedCount, setTypedCount] = useState(0);
  const [cardsStarted, setCardsStarted] = useState(false);
  const [activeCard, setActiveCard] = useState(-1);
  const segments = [t.title, t.accent];
  const firstEnd = segments[0].length;
  const totalLength = segments[0].length + segments[1].length;
  const visibleTitle = segments[0].slice(0, Math.min(typedCount, firstEnd));
  const visibleAccent = segments[1].slice(0, Math.max(0, typedCount - firstEnd));

  useEffect(() => {
    if (!inView) return;
    setTypedCount(0);
    setCardsStarted(false);
    if (reduce) { setTypedCount(totalLength); setCardsStarted(true); return; }
    const startedAt = performance.now();
    const id = window.setInterval(() => {
      const next = Math.min(totalLength, Math.floor((performance.now() - startedAt) / 24));
      setTypedCount(next);
      if (next >= totalLength) {
        window.clearInterval(id);
        window.setTimeout(() => setCardsStarted(true), 220);
      }
    }, 40);
    return () => window.clearInterval(id);
  }, [inView, locale, reduce, totalLength]);

  useEffect(() => {
    if (!cardsStarted || reduce) return;
    setActiveCard(0);
    let current = 0;
    const id = window.setInterval(() => {
      current += 1;
      if (current >= METRICS.length) { setActiveCard(-1); window.clearInterval(id); return; }
      setActiveCard(current);
    }, 760);
    return () => window.clearInterval(id);
  }, [cardsStarted, reduce]);

  const moveHighlight = (event: React.MouseEvent<HTMLDivElement>) => {
    const bounds = headingRef.current?.getBoundingClientRect();
    if (!bounds || !headingRef.current) return;
    headingRef.current.style.setProperty("--value-x", `${event.clientX - bounds.left}px`);
    headingRef.current.style.setProperty("--value-y", `${event.clientY - bounds.top}px`);
  };

  return <section ref={sectionRef} id="expertise" className="overflow-hidden bg-gradient-to-b from-paper via-[#f7f9fd] to-[#edf2ff] py-24 sm:py-32"><div className="container-x"><p className="eyebrow">{t.eyebrow}</p><div ref={headingRef} onMouseMove={moveHighlight} onMouseLeave={() => { headingRef.current?.style.setProperty("--value-x", "-200px"); headingRef.current?.style.setProperty("--value-y", "-200px"); }} className="value-heading-wrap relative mt-5 max-w-[980px]">
    <h2 aria-label={`${t.title} ${t.accent}`} className="h-section min-h-[2.12em]">{visibleTitle}{typedCount <= firstEnd && typedCount < totalLength && <span className="type-caret text-brand" />}<br /><em className="accent-phrase">{visibleAccent}{typedCount > firstEnd && typedCount < totalLength && <span className="type-caret" />}</em></h2>
    <div aria-hidden="true" className="value-heading-spotlight h-section absolute inset-0"><span>{visibleTitle}</span><br /><em className="font-medium italic">{visibleAccent}</em></div>
  </div><div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{METRICS.map((metric, i) => {
    const progress = [.72, .84, .9, .96][i];
    const active = activeCard === i;
    return <motion.article key={metric.value} initial={{ opacity: 0, y: 24 }} animate={cardsStarted ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }} transition={{ duration: .65, delay: reduce ? 0 : i * .16, ease: [.22, 1, .36, 1] }} className={`value-card flex min-h-[350px] flex-col rounded-[22px] border border-line bg-gradient-to-b from-white to-[#f5f7ff] p-7 shadow-card ${active ? "value-card--active" : ""}`}>
      <p className="font-mono text-[11px] uppercase tracking-wider text-brand">0{i + 1} · PRODUCT VALUE</p>
      <div className="relative mt-7 grid h-[104px] w-[104px] place-items-center text-brand"><svg className="value-orbit absolute inset-0 h-full w-full -rotate-90 transition-[filter] duration-500" viewBox="0 0 104 104" aria-hidden="true"><circle cx="52" cy="52" r="44" fill="none" stroke="#e5ebff" strokeWidth="8" /><motion.circle cx="52" cy="52" r="44" fill="none" stroke="url(#value-ring)" strokeLinecap="round" strokeWidth="8" initial={{ pathLength: 0 }} animate={{ pathLength: cardsStarted ? progress : 0 }} transition={{ duration: reduce ? 0 : 1.15, delay: reduce ? 0 : i * .18, ease: [.22, 1, .36, 1] }} /><defs><linearGradient id="value-ring" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#365cf5" /><stop offset="1" stopColor="#9fb7ff" /></linearGradient></defs></svg><span className="grid h-[70px] w-[70px] place-items-center rounded-full bg-brand-mist shadow-[inset_0_0_0_1px_rgb(54_92_245/.08)]"><metric.icon size={28} /></span></div>
      <p className="mt-8 text-[52px] font-normal leading-none text-ink" style={{ letterSpacing: "-.05em" }}><CountUp value={metric.value} run={cardsStarted} delay={i * 180} /></p><p className="mt-4 text-[16px] leading-7 text-body">{metric.label}</p>
    </motion.article>;
  })}</div></div></section>;
}

function Engine({ locale }: { locale: Locale }) {
  const t = COPY[locale].engine;
  const left = [["DISCOVERY", "Goals · users · constraints"], ["ARCHITECTURE", "Workflows · data · system design"], ["DELIVERY", "Interface · API · integration"]];
  const right = [["VALIDATION", "Testing and production readiness"], ["LAUNCH", "Deployment and operational handoff"], ["ITERATION", "Evidence-led product improvement"]];
  return <section id="process" className="on-dark bg-[linear-gradient(216deg,#070e20_0%,#13254d_48%,#3157d8_100%)] py-24 text-white sm:py-32"><div className="container-x"><div className="grid gap-10 lg:grid-cols-2 lg:items-end"><Reveal><p className="eyebrow text-sun">{t.eyebrow}</p><h2 className="h-section mt-5 text-white">{t.title}<br /><em className="accent-phrase">{t.accent}</em></h2></Reveal><Reveal delay={.1}><p className="max-w-[54ch] text-[17px] leading-7 text-white/75">{t.body}</p></Reveal></div><div className="mt-14 grid items-center gap-8 lg:grid-cols-[1fr_260px_1fr]">
    <div className="space-y-4">{left.map(([title, body], i) => <Reveal key={title} delay={i * .07}><div className="rounded-2xl border border-white/20 bg-white/[.08] p-5 backdrop-blur"><p className="font-mono text-[11px] uppercase tracking-wider text-sun">{title}</p><p className="mt-2 text-sm text-white/70">{body}</p></div></Reveal>)}</div>
    <Reveal className="relative mx-auto grid h-[230px] w-[230px] place-items-center rounded-full border border-dashed border-white/65"><div className="absolute inset-6 rounded-full border border-white/20" /><div className="grid h-[138px] w-[138px] place-items-center rounded-full bg-[radial-gradient(circle,#6f8fff,#365cf5_62%,#13254d)] text-center shadow-[0_0_50px_rgb(54_92_245/.48)]"><span><strong className="block text-[32px] text-white">IU</strong><span className="font-mono text-[9px] uppercase tracking-[.14em] text-sun">DELIVERY ENGINE</span></span></div></Reveal>
    <div className="space-y-4">{right.map(([title, body], i) => <Reveal key={title} delay={i * .07}><div className="rounded-2xl border border-white/20 bg-white/[.08] p-5 backdrop-blur"><p className="font-mono text-[11px] uppercase tracking-wider text-sun">{title}</p><p className="mt-2 text-sm text-white/70">{body}</p></div></Reveal>)}</div>
  </div></div></section>;
}

function AtWork({ locale }: { locale: Locale }) {
  const t = COPY[locale].atWork;
  const [active, setActive] = useState(0);
  const conversations = [
    { name: "Product recovery", sub: "STABILISE · PRIORITISE · SHIP", lines: ["Map the current product and identify the highest-risk workflow.", "Turn the findings into an ordered delivery plan.", "Ship the smallest production-safe improvement first."] },
    { name: "New platform", sub: "DISCOVER · ARCHITECT · BUILD", lines: ["Define roles, workflows and the system boundary.", "Build the shared foundation and primary journey.", "Validate the product with real operational scenarios."] },
    { name: "Frontend system", sub: "DESIGN SYSTEM · STATE · QUALITY", lines: ["Create reusable visual and interaction patterns.", "Connect complex state without confusing the user.", "Test responsive, accessible and failure states."] },
  ];
  const current = conversations[active];
  return <section id="about" className="bg-gradient-to-b from-[#edf2ff] to-white py-24 sm:py-32"><div className="container-x"><div className="grid gap-12 lg:grid-cols-2"><Reveal><p className="eyebrow">{t.eyebrow}</p><h2 className="mt-5 text-[38px] font-normal leading-[1.06] sm:text-[52px]">{t.title}<br /><em className="accent-phrase">{t.accent}</em></h2></Reveal><Reveal delay={.1}><p className="text-[17px] leading-7 text-muted">{t.body}</p><p className="mt-4 text-[17px] leading-7 text-muted">Based in Abuja, Nigeria. Six-plus years across climate technology, healthcare, mobility, AI, fintech and education.</p></Reveal></div><div className="mt-12 grid gap-7 lg:grid-cols-[310px_1fr]">
    <div className="space-y-3">{conversations.map((item, i) => <button key={item.name} onClick={() => setActive(i)} className={`w-full rounded-2xl border p-4 text-left transition ${active === i ? "border-brand/50 bg-white shadow-card" : "border-line bg-white/55"}`}><span className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand to-deep text-sm text-white">{i + 1}</span><span><strong className="block font-medium text-ink">{item.name}</strong><span className="font-mono text-[9px] uppercase tracking-wider text-brand-dark">{item.sub}</span></span></span></button>)}</div>
    <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-[24px] border border-line bg-white/75 p-5 shadow-card sm:p-8"><div className="mx-auto max-w-[680px] overflow-hidden rounded-[20px] border border-line bg-white shadow-float"><div className="flex items-center justify-between border-b border-line bg-gradient-to-r from-paper to-brand-mist px-5 py-4"><span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-deep text-sm text-white">IU</span><span><strong className="block text-sm text-ink">Iniubong</strong><span className="text-xs text-muted">Product engineering</span></span></span><span className="rounded-full border border-line px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-muted">WORKFLOW</span></div><div className="space-y-4 p-5 sm:p-7">{current.lines.map((line, i) => <motion.div key={line} initial={{ opacity: 0, x: i % 2 ? 18 : -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .12 * i }} className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${i === 1 ? "ml-auto bg-deep text-white" : "bg-brand-mist text-body"}`}>{line}</motion.div>)}<div className="flex items-center gap-2 pt-2 font-mono text-[9px] uppercase tracking-wider text-brand-dark"><FiCheck /> Clear next step · visible ownership</div></div></div></motion.div>
  </div></div></section>;
}

function Work() {
  return <section id="work" className="bg-[linear-gradient(#e8efff,#f5f7ff_26%,#fff_72%)] py-24 sm:py-32"><div className="container-x"><Reveal><p className="eyebrow">{COPY.en.work.eyebrow}</p><h2 className="h-section mt-5">{COPY.en.work.title} <em className="accent-phrase">{COPY.en.work.accent}</em></h2><p className="mt-4 font-mono text-[9px] uppercase tracking-[.1em] text-muted">{COPY.en.work.note}</p></Reveal><div className="mt-12 space-y-7">{WORK.map((item, i) => <Reveal key={item.title} delay={i * .06}><a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${item.title} live product`} className="project-showcase group block overflow-hidden rounded-[28px] border bg-white shadow-card focus-visible:outline-offset-4" style={{ borderColor: `${item.deep}24` }}><article className="grid lg:min-h-[500px] lg:grid-cols-[1.18fr_.82fr]">
    <div className={`relative flex min-h-[320px] items-center overflow-hidden p-4 sm:min-h-[420px] sm:p-7 lg:min-h-0 ${i % 2 ? "lg:order-2" : ""}`} style={{ background: `radial-gradient(circle at 20% 15%, ${item.accent}70, transparent 42%), linear-gradient(145deg, ${item.surface}, ${item.deep})` }}><span className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[.14em] text-white/75">LIVE PRODUCT · {item.number}</span><div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full border border-white/15" /><div className="absolute -bottom-10 -right-4 h-40 w-40 rounded-full border border-white/20" />
      <div className="relative mt-7 w-full overflow-hidden rounded-[16px] border border-white/25 bg-[#080f22] shadow-[0_35px_80px_-24px_rgb(0_0_0/.58)] transition duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.015]"><div className="flex h-9 items-center justify-between border-b border-white/10 bg-[#0d1935] px-3"><span className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-[#ff7b70]" /><span className="h-2 w-2 rounded-full bg-[#ffd56b]" /><span className="h-2 w-2 rounded-full bg-[#63d7bd]" /></span><span className="max-w-[62%] truncate rounded-full bg-white/[.07] px-3 py-1 font-mono text-[8px] text-white/45">{item.href.replace("https://", "")}</span><FiExternalLink className="text-white/40" size={12} /></div><div className="relative aspect-[16/10] overflow-hidden bg-white"><Image src={item.image} alt={`${item.title} live interface`} fill sizes="(max-width:1024px) 100vw, 58vw" className="object-cover object-top transition-transform duration-[1800ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.025]" /></div></div>
    </div>
    <div className={`flex flex-col justify-between p-7 sm:p-10 lg:p-12 ${i % 2 ? "lg:order-1" : ""}`}><div><div className="flex items-center justify-between gap-4"><span className="rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider" style={{ backgroundColor: item.surface, color: item.deep }}>{item.tag}</span><span className="font-mono text-[11px] text-muted">{item.number} / 03</span></div><p className="mt-8 font-mono text-[10px] uppercase tracking-[.12em]" style={{ color: item.deep }}>{item.meta}</p><h3 className="mt-3 text-[32px] font-normal leading-[1.03] text-ink sm:text-[38px]">{item.title}</h3><p className="mt-5 text-[16px] leading-7 text-body">{item.text}</p><ul className="mt-7 space-y-3">{item.capabilities.map((capability) => <li key={capability} className="flex items-center gap-3 text-sm text-ink/80"><span className="grid h-6 w-6 flex-none place-items-center rounded-full" style={{ backgroundColor: item.surface, color: item.deep }}><FiCheck size={13} /></span>{capability}</li>)}</ul><div className="mt-7 flex flex-wrap gap-2">{item.stack.map((technology) => <span key={technology} className="rounded-full border border-line bg-paper px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-muted">{technology}</span>)}</div></div><div className="mt-9 flex items-center justify-between border-t border-line pt-6"><span className="text-sm font-medium" style={{ color: item.deep }}>Open live product</span><span className="grid h-11 w-11 place-items-center rounded-full text-white transition duration-500 group-hover:rotate-[-10deg] group-hover:scale-110" style={{ backgroundColor: item.deep }}><FiArrowRight /></span></div></div>
  </article></a></Reveal>)}</div></div></section>;
}

function Proposal({ locale, onProposal }: { locale: Locale; onProposal: (context: string) => void }) {
  const t = COPY[locale].proposal;
  const types = ["New product", "Existing platform", "Frontend system"];
  const stages = ["Idea", "Design", "In build", "Needs recovery", "Scaling"];
  const [type, setType] = useState(types[0]);
  const [stage, setStage] = useState(stages[1]);
  const [scope, setScope] = useState(3);
  const context = `${type.toLowerCase()} at the ${stage.toLowerCase()} stage, estimated scope ${scope}/5`;
  return <section id="contact" className="bg-gradient-to-b from-white via-[#f5f7ff] to-[#edf2ff] py-24 sm:py-32"><div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]"><Reveal><p className="eyebrow">{t.eyebrow}</p><h2 className="mt-5 text-[38px] font-normal leading-[1.06] sm:text-[52px]">{t.title}<br /><em className="accent-phrase">{t.accent}</em></h2><p className="mt-5 max-w-[54ch] text-[17px] leading-7 text-muted">{t.body}</p><div className="mt-8 rounded-[24px] border border-line bg-white p-6 shadow-card sm:p-7"><p className="label">What are you building?</p><div className="grid grid-cols-3 gap-1 rounded-full bg-paper p-1">{types.map((value) => <button key={value} onClick={() => setType(value)} className={`rounded-full px-2 py-2.5 text-[13px] transition ${type === value ? "bg-deep text-white" : "text-ink/65"}`}>{value}</button>)}</div><p className="label mt-6">Current stage</p><div className="flex flex-wrap gap-2">{stages.map((value) => <button key={value} onClick={() => setStage(value)} className={`rounded-full border px-3.5 py-2 text-sm ${stage === value ? "border-brand bg-brand text-white" : "border-line text-ink"}`}>{value}</button>)}</div><div className="mt-6 flex items-baseline justify-between"><label htmlFor="scope" className="font-mono text-[10px] uppercase tracking-wider text-muted">Approximate scope</label><span className="text-[32px] text-ink">{scope}/5</span></div><input id="scope" type="range" min="1" max="5" value={scope} onChange={(e) => setScope(Number(e.target.value))} className="range-brand mt-4 w-full" style={{ ["--p" as string]: `${((scope - 1) / 4) * 100}%` }} /><button onClick={() => onProposal(context)} className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-deep-2 to-deep px-6 py-3.5 text-[15px] text-white hover:brightness-110">Build my project brief <FiArrowRight /></button></div></Reveal>
    <Reveal delay={.1} className="relative mx-auto w-full max-w-[560px]"><div className="absolute inset-x-6 bottom-[-14px] top-6 rotate-[3deg] rounded-[22px] border border-line bg-white/70 shadow-card" /><div className="absolute inset-x-3 bottom-[-7px] top-3 -rotate-[2deg] rounded-[22px] border border-line bg-white/85 shadow-card" /><article className="relative overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_40px_80px_-30px_rgb(11_23_51/.35)]"><header className="flex items-center justify-between border-b border-line bg-gradient-to-r from-paper to-[#edf2ff] px-6 py-4"><span className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-full bg-deep font-mono text-[10px] text-sun">IU</span><strong className="text-sm text-ink">Project direction</strong></span><span className="font-mono text-[9px] uppercase tracking-wider text-muted">REF IU-PREVIEW</span></header><div className="p-6"><p className="font-mono text-[9px] uppercase tracking-wider text-muted">Prepared for your first conversation</p><h3 className="mt-3 text-[24px] font-normal text-ink">{type}</h3><div className="mt-6 grid grid-cols-3 gap-2.5">{[["Stage", stage], ["Scope", `${scope}/5`], ["Channel", "Your choice"]].map(([label, value], i) => <div key={label} className={`rounded-xl p-3 ${i === 2 ? "bg-deep text-white" : "bg-paper"}`}><p className={`text-[10px] ${i === 2 ? "text-white/60" : "text-muted"}`}>{label}</p><p className={`mt-1 text-sm font-medium ${i === 2 ? "text-sun" : "text-ink"}`}>{value}</p></div>)}</div><div className="mt-7 space-y-4">{["Product goals and users", "System and workflow review", "Delivery path and next decision"].map((line, i) => <div key={line} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-brand-tint font-mono text-[10px] text-brand-dark">0{i + 1}</span><span className="text-sm text-body">{line}</span></div>)}</div><div className="mt-7 rounded-xl border border-brand/20 bg-brand-mist p-4"><p className="text-sm leading-6 text-ink">Continue on WhatsApp for speed or LinkedIn for professional context. Nothing is submitted automatically.</p></div></div><p className="border-t border-line bg-paper px-6 py-3 font-mono text-[9px] uppercase tracking-wider text-muted">Illustrative project brief · no obligation</p></article></Reveal>
  </div></section>;
}

function Faq({ locale }: { locale: Locale }) {
  const t = COPY[locale].faq;
  const [open, setOpen] = useState<number | null>(null);
  return <section className="bg-gradient-to-b from-paper to-white py-24 sm:py-28"><div className="container-x"><Reveal><p className="eyebrow">{t.eyebrow}</p><h2 className="mt-5 text-[40px] font-normal leading-[1.1] sm:text-[56px]">{t.title}<br /><em className="accent-phrase">{t.accent}</em></h2></Reveal><div className="mt-10">{FAQ.map(([q, a], i) => <div key={q} className={`${i === 0 ? "border-t" : ""} border-b border-ink/10`}><button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left text-[19px] font-medium text-ink sm:text-[22px]">{q}<span className={`text-brand transition ${open === i ? "rotate-45" : ""}`}>+</span></button><div className={`grid transition-[grid-template-rows] duration-500 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><div className="overflow-hidden"><p className="max-w-[900px] pb-7 text-[17px] leading-7 text-muted">{a}</p></div></div></div>)}</div></div></section>;
}

function Closing({ locale, onProposal }: { locale: Locale; onProposal: () => void }) {
  const t = COPY[locale].close;
  const chips = [[FiCode, "Product"], [FiLayers, "Systems"], [FiShield, "Quality"], [FiUsers, "Teams"], [FiZap, "Launch"]] as const;
  return <section className="on-dark relative overflow-hidden bg-[linear-gradient(#0b1733,#09142c_60%,#050b18)] py-24 text-white"><div className="closing-grid absolute inset-0" /><div className="container-x relative grid items-center gap-14 lg:grid-cols-2"><Reveal><p className="eyebrow text-white/80">{t.eyebrow}</p><h2 className="mt-4 text-[56px] font-semibold leading-none text-white lg:text-[82px]" style={{ letterSpacing: "-.05em" }}>{t.before}<em className="closing-em block pr-2 font-semibold italic">{t.accent}</em></h2><p className="mt-7 max-w-[520px] text-[19px] leading-7 text-white/80">{t.body}</p><button onClick={onProposal} className="mt-9 inline-flex h-[52px] items-center gap-2 rounded-full bg-gradient-to-b from-[#edf2ff] to-sun px-7 text-[17px] font-medium text-deep shadow-[0_0_28px_rgb(159_183_255/.5)]">{t.cta}<FiArrowRight /></button></Reveal><Reveal delay={.1} className="relative mx-auto aspect-square w-full max-w-[560px]"><div className="absolute inset-[12%] rounded-full border border-white/15" /><div className="absolute inset-[24%] rounded-full border border-dashed border-white/30" /><div className="absolute inset-[34%] grid place-items-center rounded-full bg-[radial-gradient(circle,#6f8fff,#365cf5_62%,#13254d)] shadow-[0_0_70px_rgb(54_92_245/.58)]"><span className="text-center"><strong className="block text-[36px]">IU</strong><span className="font-mono text-[8px] uppercase tracking-[.14em] text-sun">PRODUCT ENGINE</span></span></div>{chips.map(([Icon, label], i) => { const positions = ["left-0 top-[18%]", "right-0 top-[20%]", "left-0 bottom-[18%]", "right-0 bottom-[20%]", "left-1/2 top-0 -translate-x-1/2"]; return <span key={label} className={`absolute ${positions[i]} inline-flex items-center gap-2 rounded-full border border-brand/40 bg-deep/80 px-4 py-2 text-sm shadow-[0_0_24px_rgb(54_92_245/.22)] backdrop-blur`}><Icon className="text-sun" />{label}</span>; })}</Reveal></div></section>;
}

function Footer({ locale, onProposal }: { locale: Locale; onProposal: () => void }) {
  const t = COPY[locale].nav;
  return <footer className="bg-[radial-gradient(70%_80%_at_50%_40%,#172b5c,#080f22_72%)] pb-8 pt-20 text-[#e8eeff]/85 sm:pt-24"><div className="container-x"><div className="grid gap-12 lg:grid-cols-[1.15fr_repeat(3,1fr)]"><div><div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-full border border-white/20 font-mono text-sm text-sun">IU</span><span><strong className="block text-xl font-medium text-white">Iniubong Udofot</strong><span className="text-sm text-white/55">Product Engineer &amp; Senior Software Engineer</span></span></div><p className="mt-5 text-[22px] leading-tight font-medium text-white">From idea to production.</p><button onClick={onProposal} className="mt-6 rounded-full bg-gradient-to-b from-[#edf2ff] to-sun px-6 py-3 font-medium text-deep shadow-[0_0_28px_rgb(159_183_255/.34)]">{t.proposal}</button></div>
    <nav><h3 className="font-mono text-[11px] font-normal uppercase tracking-wider text-white/50">Explore</h3><ul className="mt-5 space-y-3.5 text-[15px]">{[[t.work,"#work"],[t.process,"#process"],[t.about,"#about"],[t.contact,"#contact"]].map(([label,href]) => <li key={href}><button onClick={() => scrollTo(href)} className="hover:text-white">{label}</button></li>)}</ul></nav>
    <nav><h3 className="font-mono text-[11px] font-normal uppercase tracking-wider text-white/50">Connect</h3><ul className="mt-5 space-y-3.5 text-[15px]"><li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a></li><li><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a></li><li><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></li><li><a href="mailto:iniubongudofot2000@gmail.com">Email</a></li></ul></nav>
    <nav><h3 className="font-mono text-[11px] font-normal uppercase tracking-wider text-white/50">Documents</h3><ul className="mt-5 space-y-3.5 text-[15px]"><li><a href="/resume">Online résumé</a></li><li><a href="/RESUME.pdf" download>Download PDF</a></li><li><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">Project archive</a></li></ul></nav></div>
    <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-[13px] text-white/60 sm:flex-row"><p>© {new Date().getFullYear()} Iniubong Udofot. All rights reserved.</p><p>Abuja, Nigeria · Available for remote collaboration</p></div>
  </div></footer>;
}

function CookieConsent() {
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(!localStorage.getItem("iu-cookie-choice")); }, []);
  if (!show) return null;
  const choose = (value: string) => { localStorage.setItem("iu-cookie-choice", value); setShow(false); };
  return <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="fixed bottom-4 left-4 z-[80] max-w-[360px] rounded-2xl border border-line bg-white p-5 shadow-float"><p className="text-sm leading-6 text-muted">This site uses essential storage for language and preference choices. No advertising cookies are used.</p><div className="mt-4 flex gap-2"><button onClick={() => choose("accept")} className="rounded-full bg-deep px-4 py-2 text-sm font-medium text-white">Accept</button><button onClick={() => choose("decline")} className="rounded-full border border-line px-4 py-2 text-sm text-muted">Decline</button></div></motion.div>;
}

export default function PortfolioLanding() {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [modal, setModal] = useState(false);
  const [context, setContext] = useState("");
  const [announcement, setAnnouncement] = useState(0);
  const reduce = useReducedMotion();
  const announcements = useMemo(() => locale === "en" ? ["Available for selected product engineering engagements", "From idea to production in one connected delivery path", "Start with a focused project conversation"] : ["Disponible para proyectos seleccionados", "De la idea a producción en un solo proceso", "Comienza con una conversación enfocada"], [locale]);
  useEffect(() => { const saved = localStorage.getItem("iu-locale") as Locale | null; if (saved === "en" || saved === "es") setLocaleState(saved); }, []);
  useEffect(() => { if (reduce) return; const id = setInterval(() => setAnnouncement((i) => (i + 1) % announcements.length), 5200); return () => clearInterval(id); }, [announcements.length, reduce]);
  const setLocale = (value: Locale) => { setLocaleState(value); localStorage.setItem("iu-locale", value); document.documentElement.lang = value; };
  const openProposal = (nextContext = "") => { setContext(nextContext); setModal(true); };
  return <main className="min-h-screen bg-paper">
    <div className="relative flex h-9 items-center justify-center overflow-hidden bg-sun px-4 text-deep"><AnimatePresence mode="wait" initial={false}><motion.button key={`${locale}-${announcement}`} onClick={() => openProposal(announcements[announcement])} initial={{ x: "35vw", opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: "-35vw", opacity: 0 }} transition={{ duration: reduce ? 0 : .8 }} className="absolute inset-0 flex items-center justify-center gap-2 px-4 text-[12px] sm:text-[13px]"><span className="truncate">{announcements[announcement]}</span><span className="hidden text-deep/40 sm:inline">—</span><span className="flex-none font-medium underline decoration-deep/30 underline-offset-4">{COPY[locale].nav.proposal}</span></motion.button></AnimatePresence></div>
    <Header locale={locale} setLocale={setLocale} onProposal={() => openProposal()} />
    <Hero locale={locale} onProposal={openProposal} />
    <TrustRail />
    <Metrics locale={locale} />
    <Engine locale={locale} />
    <AtWork locale={locale} />
    <Work />
    <Proposal locale={locale} onProposal={openProposal} />
    <Faq locale={locale} />
    <Closing locale={locale} onProposal={() => openProposal()} />
    <Footer locale={locale} onProposal={() => openProposal()} />
    <CookieConsent />
    <ContactChoice open={modal} onClose={() => setModal(false)} context={context} />
  </main>;
}
