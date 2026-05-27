"use client";

import { useEffectEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  Download,
  Mail,
  MoveRight,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  forwardRef,
  startTransition,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { SoundProvider, useSound } from "@/components/providers/sound-provider";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { Magnetic } from "@/components/ui/magnetic";
import { NoiseOverlay } from "@/components/ui/noise-overlay";
import { Preloader } from "@/components/ui/preloader";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import {
  aboutCards,
  journey,
  navItems,
  projects,
  resumeBullets,
  roles,
  servicePills,
  skills,
  socials,
  stats,
  techOrbit,
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const HeroScene = dynamic(() => import("./scene").then((module) => module.HeroScene), {
  ssr: false,
  loading: () => <div className="h-full w-full rounded-[2rem] bg-white/5" />,
});

const OrbitScene = dynamic(() => import("./scene").then((module) => module.OrbitScene), {
  ssr: false,
  loading: () => <div className="h-full w-full rounded-[2rem] bg-white/5" />,
});

type Project = (typeof projects)[number];

function Shell() {
  const [ready, setReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [secretMode, setSecretMode] = useState(false);
  const [typedIndex, setTypedIndex] = useState(0);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const heroMetaRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { setScrollIntensity, toggleSound, enabled, playClick } = useSound();
  const { scrollYProgress } = useScroll();
  const heroParallax = useTransform(scrollYProgress, [0, 0.2], [0, 110]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0.15]);

  const typedRole = roles[typedIndex];

  useEffect(() => {
    if (!ready) {
      return;
    }

    const interval = window.setInterval(() => {
      setTypedIndex((current) => (current + 1) % roles.length);
    }, 2300);

    return () => window.clearInterval(interval);
  }, [ready]);

  useLayoutEffect(() => {
    if (!ready || prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .fromTo(
          titleRef.current?.querySelectorAll("span") ?? [],
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.08 },
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.7",
        )
        .fromTo(
          heroMetaRef.current?.children ?? [],
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08 },
          "-=0.5",
        );
    });

    return () => ctx.revert();
  }, [prefersReducedMotion, ready]);

  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      const delta = Math.min(Math.abs(current - previous) / 80, 1);
      previous = current;
      setScrollIntensity(delta);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [setScrollIntensity]);

  const handleSecretKey = useEffectEvent((key: string) => {
    if (key.toLowerCase() === "g") {
      setSecretMode((current) => !current);
    }
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => handleSecretKey(event.key);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const splitName = useMemo(() => ["Subhanshi", "Agrawal"], []);

  return (
    <div className={cn("relative overflow-x-clip", secretMode && "bg-[#030816]")}>
      <NoiseOverlay />
      <ScrollProgress />
      <CustomCursor />
      <Preloader active={!ready} onComplete={() => setReady(true)} />

      <div
        className={cn(
          "pointer-events-none fixed inset-0 z-0 transition-opacity duration-700",
          secretMode ? "opacity-100" : "opacity-60",
        )}
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(79,168,255,0.18), transparent 30%), radial-gradient(circle at 80% 15%, rgba(140,109,255,0.18), transparent 24%), radial-gradient(circle at 50% 80%, rgba(122,247,255,0.12), transparent 30%)",
        }}
      />

      <header className="fixed inset-x-0 top-0 z-40 px-4 py-4">
        <div className="section-shell glass-panel flex items-center justify-between rounded-full px-4 py-3 sm:px-6">
          <Magnetic strength={16}>
            <Link href="#" data-cursor="home" className="display-title text-lg font-semibold tracking-tight">
              SA / Studio
            </Link>
          </Magnetic>
          <nav className="hidden items-center gap-6 text-sm text-white/72 lg:flex">
            {navItems.map((item) => (
              <Magnetic key={item.href} strength={12}>
                <a
                  href={item.href}
                  data-cursor="jump"
                  onClick={playClick}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </Magnetic>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={enabled ? "Mute ambient sounds" : "Enable ambient sounds"}
              onClick={() => {
                playClick();
                toggleSound();
              }}
              data-cursor="sound"
              className="glass-panel flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition hover:text-white"
            >
              {enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
            <Magnetic strength={10}>
              <a
                href="#contact"
                data-cursor="connect"
                onClick={playClick}
                className="glass-panel hidden rounded-full px-4 py-2 text-sm font-medium text-white transition hover:border-white/30 sm:block"
              >
                Let&apos;s Build
              </a>
            </Magnetic>
          </div>
        </div>
      </header>

      <main className="relative z-10 snap-y snap-proximity">
        <section
          id="hero"
          className="relative flex min-h-screen snap-start items-center overflow-hidden pt-28"
        >
          <div className="section-shell grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div style={{ y: heroParallax, opacity: heroOpacity }} className="relative z-10">
              <p className="eyebrow mb-5">Immersive Product Portfolio</p>
              <h1
                ref={titleRef}
                className="display-title text-balance text-[clamp(3.6rem,11vw,8.8rem)] font-semibold leading-[0.9]"
              >
                {splitName.map((part) => (
                  <span key={part} className="block overflow-hidden">
                    <span className="block">{part}</span>
                  </span>
                ))}
              </h1>
              <p ref={subtitleRef} className="mt-6 max-w-xl text-lg leading-8 text-white/70 sm:text-xl">
                Cinematic digital experiences for brands and products that want
                engineering precision, design-led storytelling, and a future-facing edge.
              </p>

              <div ref={heroMetaRef} className="mt-8 flex flex-wrap items-center gap-3">
                <div className="glass-panel rounded-full px-4 py-2 text-sm text-white/78">
                  <span className="mr-2 inline-flex h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(122,247,255,0.8)]" />
                  {typedRole}
                </div>
                <div className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/52">
                  Based in India · Remote Worldwide
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Magnetic>
                  <a
                    href="#projects"
                    data-cursor="explore"
                    onClick={playClick}
                    className="group glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                  >
                    View Featured Work
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </Magnetic>
                <Magnetic strength={18}>
                  <a
                    href="#resume"
                    data-cursor="resume"
                    onClick={playClick}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm text-white/76 transition hover:border-white/30 hover:text-white"
                  >
                    Resume Snapshot
                  </a>
                </Magnetic>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ y: -6, rotateX: 4, rotateY: -4 }}
                    className="glass-panel rounded-[1.6rem] p-5"
                  >
                    <p className="display-title text-3xl font-semibold">{stat.value}</p>
                    <p className="mt-2 text-sm leading-6 text-white/58">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <div className="relative h-[540px] min-h-[420px] lg:h-[720px]">
              <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-b from-sky-500/12 via-transparent to-transparent blur-3xl" />
              <div className="glass-panel absolute inset-0 overflow-hidden rounded-[2rem]">
                <HeroScene />
              </div>
              <motion.div
                className="glass-panel absolute bottom-5 left-5 max-w-[18rem] rounded-[1.4rem] p-4"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-white/48">
                  <AudioLines className="h-3.5 w-3.5" />
                  Spatial Motion
                </div>
                <p className="text-sm leading-6 text-white/66">
                  A shader-driven object, dynamic cursor lighting, and ambient particles establish the cinematic tone.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="about" className="snap-start py-24 sm:py-30">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="eyebrow">About Me</p>
              <h2 className="display-title mt-4 text-4xl font-semibold sm:text-6xl">
                Building luxury-grade interfaces that feel tactile, calm, and alive.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/64">
                I work at the intersection of product strategy, interaction design, and frontend engineering to create digital experiences that carry atmosphere as well as utility.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {servicePills.map((pill) => (
                  <div
                    key={pill.label}
                    className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/74"
                  >
                    <pill.icon className="h-4 w-4 text-cyan-300" />
                    {pill.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5">
              <div className="glass-panel grid min-h-[380px] overflow-hidden rounded-[2rem] lg:grid-cols-[1fr_0.9fr]">
                <div className="relative h-80 lg:h-full">
                  <OrbitScene />
                </div>
                <div className="p-6 sm:p-8">
                  <p className="eyebrow">3D Profile Showcase</p>
                  <h3 className="display-title mt-4 text-2xl font-semibold">A hybrid profile: systems thinker, visual maker, technical builder.</h3>
                  <p className="mt-4 text-sm leading-7 text-white/62">
                    My process moves from narrative concept to motion prototype to implementation architecture, which keeps strategy, aesthetics, and performance aligned.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {techOrbit.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs uppercase tracking-[0.25em] text-white/56"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {aboutCards.map((card, index) => (
                  <motion.article
                    key={card.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.6, delay: index * 0.08 }}
                    whileHover={{ rotateX: 6, rotateY: index % 2 === 0 ? -6 : 6, y: -8 }}
                    className="glass-panel rounded-[1.7rem] p-6"
                  >
                    <card.icon className="h-6 w-6 text-cyan-300" />
                    <h4 className="mt-6 text-lg font-semibold">{card.title}</h4>
                    <p className="mt-3 text-sm leading-7 text-white/58">{card.text}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="snap-start py-24 sm:py-30">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-transparent" />
              <div className="relative">
                <p className="eyebrow">Skills Orbit</p>
                <h2 className="display-title mt-4 text-4xl font-semibold">Creative technology grounded in systems thinking.</h2>
                <p className="mt-4 max-w-lg text-sm leading-7 text-white/62">
                  I blend interaction design, production-ready engineering, and motion craft so prototypes can evolve smoothly into shipped products.
                </p>
                <div className="mt-8 h-80 overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/20">
                  <OrbitScene />
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.label}
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  className="glass-panel rounded-[1.5rem] p-5"
                >
                  <div className="mb-3 flex items-center justify-between text-sm text-white/72">
                    <span>{skill.label}</span>
                    <span className="text-white/45">{skill.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/7">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.15 + index * 0.08 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="snap-start py-24 sm:py-30">
          <div className="section-shell">
            <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="eyebrow">Featured Projects</p>
                <h2 className="display-title mt-4 text-4xl font-semibold sm:text-6xl">
                  Immersive work shaped like product stories.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-white/58">
                Scroll through a horizontal reel of signature work, each one blending premium art direction with product-grade delivery.
              </p>
            </div>

            <div className="hidden lg:block">
              <HorizontalGallery
                onOpen={(project) => startTransition(() => setSelectedProject(project))}
              />
            </div>

            <div className="grid gap-5 lg:hidden">
              {projects.map((project) => (
                <article key={project.title} className="glass-panel rounded-[1.8rem] p-6">
                  <p className="text-sm uppercase tracking-[0.35em] text-white/44">{project.category}</p>
                  <h3 className="display-title mt-3 text-3xl font-semibold">{project.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/62">{project.description}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm"
                  >
                    View Project
                    <MoveRight className="h-4 w-4" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="snap-start py-24 sm:py-30">
          <div className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow">Experience / Journey</p>
              <h2 className="display-title mt-4 text-4xl font-semibold sm:text-5xl">
                A scroll-led narrative from engineering foundations to cinematic product work.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-white/58">
                The timeline unfolds as a story: backend depth, product systems, and motion-rich interfaces converging into one multidisciplinary practice.
              </p>
            </div>

            <div className="space-y-5">
              {journey.map((item, index) => (
                <motion.article
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  className="glass-panel relative overflow-hidden rounded-[1.8rem] p-7"
                >
                  <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-cyan-300 via-sky-400 to-violet-500" />
                  <p className="text-xs uppercase tracking-[0.4em] text-white/44">{item.year}</p>
                  <h3 className="mask-text mt-3 display-title text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-white/62">{item.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="resume" className="snap-start py-24 sm:py-30">
          <div className="section-shell grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="glass-panel rounded-[2rem] p-8 sm:p-10">
              <p className="eyebrow">Resume Snapshot</p>
              <h2 className="display-title mt-4 text-4xl font-semibold">
                A premium summary of craft, systems, and delivery.
              </h2>
              <div className="mt-8 space-y-4">
                {resumeBullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="flex items-start gap-3 rounded-[1.2rem] border border-white/8 bg-white/[0.02] px-4 py-4"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                    <p className="text-sm leading-7 text-white/62">{bullet}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <a
                    href="/Subhanshi-Agrawal-Resume.txt"
                    download
                    data-cursor="download"
                    className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </a>
                </Magnetic>
                <Magnetic strength={14}>
                  <a
                    href="#contact"
                    data-cursor="talk"
                    onClick={playClick}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-white/72"
                  >
                    Request Full Case Studies
                  </a>
                </Magnetic>
              </div>
            </div>

            <div className="glass-panel rounded-[2rem] p-8">
              <p className="eyebrow">Signals</p>
              <div className="mt-5 grid gap-4">
                {[
                  ["Design Systems", "From tokens and components to scalable UI governance."],
                  ["3D Frontend", "Real-time scenes, shader treatments, and interactive motion."],
                  ["Full Stack Delivery", "Production-ready web apps, APIs, and experience performance."],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] p-5">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/56">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="snap-start pb-24 pt-24 sm:pb-30 sm:pt-30">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.86fr_1.14fr]">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="display-title mt-4 text-4xl font-semibold sm:text-6xl">
                Let&apos;s shape something with atmosphere.
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-8 text-white/62">
                Whether you&apos;re building a premium product, rethinking a brand experience, or prototyping an interactive story, I can help design and ship the system.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {socials.map((social) => (
                  <Magnetic key={social.label} strength={12}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="social"
                      className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/74 transition hover:text-white"
                    >
                      <social.icon className="h-4 w-4 text-cyan-300" />
                      {social.label}
                    </a>
                  </Magnetic>
                ))}
              </div>
            </div>

            <form className="glass-panel relative overflow-hidden rounded-[2rem] p-7 sm:p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/6 via-transparent to-violet-500/10" />
              <div className="relative grid gap-4">
                <label className="grid gap-2 text-sm text-white/62">
                  Name
                  <input
                    type="text"
                    placeholder="Your name"
                    className="rounded-[1.1rem] border border-white/10 bg-black/25 px-4 py-3 outline-none transition focus:border-cyan-300/50 focus:bg-black/35"
                  />
                </label>
                <label className="grid gap-2 text-sm text-white/62">
                  Email
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="rounded-[1.1rem] border border-white/10 bg-black/25 px-4 py-3 outline-none transition focus:border-cyan-300/50 focus:bg-black/35"
                  />
                </label>
                <label className="grid gap-2 text-sm text-white/62">
                  Project Vision
                  <textarea
                    rows={6}
                    placeholder="Tell me about the experience you want to create."
                    className="rounded-[1.1rem] border border-white/10 bg-black/25 px-4 py-3 outline-none transition focus:border-cyan-300/50 focus:bg-black/35"
                  />
                </label>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <span className="text-xs uppercase tracking-[0.35em] text-white/40">
                    Replies within 48 hours
                  </span>
                  <Magnetic strength={14}>
                    <a
                      href="mailto:hello@yourstudio.dev"
                      data-cursor="send"
                      className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
                    >
                      <Mail className="h-4 w-4" />
                      Start the Conversation
                    </a>
                  </Magnetic>
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/8 px-4 py-8 text-white/45">
        <div className="section-shell flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>Designed and built for cinematic storytelling on the web.</p>
          <p>Hidden mode: press the G key.</p>
        </div>
      </footer>

      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            className="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 p-4 backdrop-blur-xl sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              onClick={(event) => event.stopPropagation()}
              className="glass-panel w-full max-w-3xl rounded-[2rem] p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">{selectedProject.category}</p>
                  <h3 className="display-title mt-4 text-4xl font-semibold">{selectedProject.title}</h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-white/64">
                    {selectedProject.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/72"
                >
                  Close
                </button>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {selectedProject.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs uppercase tracking-[0.25em] text-white/58"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-8 grid gap-3">
                {selectedProject.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-[1.2rem] border border-white/8 bg-white/[0.03] px-4 py-4 text-sm leading-7 text-white/62"
                  >
                    {highlight}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const HorizontalGallery = forwardRef<HTMLDivElement, { onOpen: (project: Project) => void }>(
  function HorizontalGallery({ onOpen }, ref) {
  const innerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: innerRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-56%"]);

  return (
    <div ref={innerRef} className="relative h-[240vh]">
      <div className="sticky top-24 overflow-hidden">
        <motion.div ref={ref} style={{ x }} className="flex gap-5 pr-[40vw]">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              whileHover={{ y: -12, rotateX: 4, rotateY: index % 2 === 0 ? -5 : 5 }}
              className="group glass-panel relative flex h-[70vh] min-h-[500px] w-[70vw] max-w-[760px] shrink-0 flex-col justify-between overflow-hidden rounded-[2.2rem] p-8"
            >
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-85 transition duration-700 group-hover:scale-105",
                  project.accent,
                )}
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--spot-x,50%)_var(--spot-y,50%),rgba(255,255,255,0.14),transparent_24%)]" />

              <div
                className="absolute inset-0"
                onMouseMove={(event) => {
                  const target = event.currentTarget;
                  const bounds = target.getBoundingClientRect();
                  target.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
                  target.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
                }}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.38em] text-white/48">{project.category}</p>
                    <h3 className="display-title mt-4 text-5xl font-semibold">{project.title}</h3>
                  </div>
                  <span className="rounded-full border border-white/12 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/52">
                    {project.year}
                  </span>
                </div>
                <p className="mt-6 max-w-xl text-base leading-8 text-white/72">{project.description}</p>
              </div>

              <div className="relative z-10">
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-black/18 px-3 py-1.5 text-xs uppercase tracking-[0.28em] text-white/56"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {project.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="rounded-[1.2rem] border border-white/8 bg-black/20 px-4 py-4 text-sm leading-6 text-white/64 backdrop-blur-md"
                    >
                      {highlight}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  data-cursor="open"
                  onClick={() => onOpen(project)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/14 px-5 py-3 text-sm font-medium text-white transition hover:border-white/30"
                >
                  Open Project Details
                  <MoveRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </div>
  );
  },
);

export function PortfolioPage() {
  return (
    <SoundProvider>
      <LenisProvider>
        <Shell />
      </LenisProvider>
    </SoundProvider>
  );
}
