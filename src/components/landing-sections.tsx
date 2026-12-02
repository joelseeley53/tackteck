import { lazy, Suspense, useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { ClientOnly } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Menu,
  MoveUpRight,
} from "lucide-react";

import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  about,
  closingCta,
  contact,
  fiveTs,
  hero,
  markets,
  navLinks,
  orgTypeOptions,
  process,
  problem,
  services,
  site,
  whoWeServeClosing,
  whyItems,
  work,
} from "@/data/content";

const NetworkScene = lazy(() => import("@/components/NetworkScene"));

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  organisation: z.string().trim().min(1, "Please enter your organisation."),
  email: z.string().trim().email("Enter a valid email address."),
  orgType: z.string().min(1, "Choose an organisation type."),
  message: z.string().trim().min(1, "Tell us what you need."),
});

type ContactValues = z.infer<typeof contactSchema>;

function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-12 grid gap-5 lg:grid-cols-[1fr_0.85fr] lg:items-end">
      <div>
        <p className={`mb-4 font-mono text-xs font-semibold uppercase tracking-normal ${dark ? "text-acid" : "text-cobalt"}`}>
          {eyebrow}
        </p>
        <h2 className={`max-w-3xl font-display text-3xl font-bold leading-[1.05] sm:text-4xl lg:text-5xl ${dark ? "text-on-ink" : "text-ink"}`}>
          {title}
        </h2>
      </div>
      {intro ? (
        <p className={`max-w-xl text-base leading-7 lg:justify-self-end ${dark ? "text-on-ink/70" : "text-muted-foreground"}`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 12);
      const current = ["home", "about", "services", "process", "work", "contact"]
        .map((id) => document.getElementById(id))
        .filter((element): element is HTMLElement => element !== null)
        .find((element) => element.getBoundingClientRect().top <= 112);
      if (current) setActiveSection(current.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`sticky top-0 z-40 border-b border-line/80 text-ink backdrop-blur-xl transition-colors duration-300 ${scrolled ? "bg-paper/95 shadow-md shadow-ink/5" : "bg-paper/85"}`}>
      <div className="mx-auto flex h-20 max-w-[96rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#home" aria-label="TackTech home" className="flex items-center">
          <Logo variant="full" className="hidden h-10 sm:block" />
          <Logo variant="icon" className="h-10 w-10 sm:hidden" />
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={activeSection === link.href.slice(1) ? "location" : undefined}
              className={`relative py-2 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:transition-transform ${activeSection === link.href.slice(1) ? "text-cobalt after:scale-x-100 after:bg-cobalt" : "text-muted-foreground after:scale-x-0 after:bg-cobalt hover:text-ink hover:after:scale-x-100"}`}
            >
              {link.label}
            </a>
          ))}
          <Button asChild size="sm" className="group ml-2">
            <a href="#contact">Start a Conversation <ArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></a>
          </Button>
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Open navigation" className="text-ink hover:bg-surface hover:text-cobalt md:hidden">
              <Menu aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(22rem,90vw)] border-l border-line bg-paper text-ink">
            <SheetHeader className="border-b border-line pb-5 text-left">
              <SheetTitle className="text-ink"><Logo variant="full" className="h-10" /></SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="mt-7 flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <SheetClose asChild key={link.href}>
                  <a href={link.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line py-4 text-left text-base font-medium text-ink">
                    <span className="flex items-center gap-3"><span className="font-mono text-xs text-cobalt">0{index + 1}</span>{link.label}</span>
                    <ChevronRight aria-hidden="true" className="h-4 w-4 text-cobalt" />
                  </a>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <Button asChild className="mt-6">
                  <a href="#contact" onClick={() => setOpen(false)}>Start a Conversation <ArrowRight aria-hidden="true" /></a>
                </Button>
              </SheetClose>
            </nav>
            <p className="absolute bottom-8 left-6 font-mono text-xs uppercase text-muted-foreground">{site.location} · Technology with Purpose</p>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function Hero() {
  const featured = work.items[0];
  const reduceMotion = useReducedMotion();
  if (!featured) return null;

  return (
    <section id="home" className="relative isolate overflow-hidden bg-paper text-ink">
      <ClientOnly fallback={null}>
        <Suspense fallback={null}>
          <NetworkScene />
        </Suspense>
      </ClientOnly>
      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-5rem)] max-w-[96rem] items-center gap-6 px-5 pb-10 pt-12 sm:px-8 lg:grid-cols-[0.98fr_1.02fr] lg:px-12 lg:py-10">
        <motion.div
          className="relative z-10 max-w-3xl py-8 lg:py-14"
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } } }}
        >
          <motion.p variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.55 }} className="mb-7 flex items-center gap-3 font-mono text-xs font-semibold uppercase text-cobalt">
            <span className="h-px w-8 bg-coral" />{hero.eyebrow}<span className="text-muted-foreground">/ {site.location}</span>
          </motion.p>
          <motion.h1 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.7, ease: "easeOut" }} className="font-display text-5xl font-bold leading-[0.94] sm:text-6xl lg:text-7xl xl:text-8xl">
            Technology<br /><span className="text-cobalt">with Purpose.</span>
          </motion.h1>
          <motion.p variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.65 }} className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
            {hero.supporting}
          </motion.p>
          <motion.div variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.55 }} className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="group h-12 px-6 shadow-lg shadow-cobalt/15">
              <a href={hero.primaryCta.href}>{hero.primaryCta.label}<ArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 border-ink/20 bg-paper/70 px-6 text-ink hover:border-cobalt hover:bg-cobalt/5 hover:text-cobalt">
              <a href={hero.secondaryCta.href}>{hero.secondaryCta.label}<ArrowDown aria-hidden="true" /></a>
            </Button>
          </motion.div>
          <motion.p variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} transition={{ duration: 0.65 }} className="mt-10 max-w-sm border-l-2 border-acid pl-4 text-sm leading-6 text-muted-foreground">
            Practical digital systems, built around the way you work.
          </motion.p>
        </motion.div>

        <Reveal className="relative z-10 mx-auto w-full max-w-[38rem] lg:justify-self-end" delay={0.24}>
          <div className="relative flex min-h-[29rem] items-center justify-center sm:min-h-[34rem] lg:min-h-[40rem]">
            <div className="absolute left-[7%] top-[12%] hidden h-20 w-20 border-l border-t border-cobalt/50 sm:block" aria-hidden="true" />
            <div className="absolute bottom-[12%] right-[4%] hidden h-28 w-28 border-b border-r border-coral/70 sm:block" aria-hidden="true" />
            <div className="absolute left-[5%] top-[20%] hidden -rotate-90 font-mono text-[10px] uppercase text-muted-foreground sm:block">TT / 001</div>
            <figure className="relative z-10 w-[min(68%,20rem)] border border-ink/20 bg-paper p-2 shadow-2xl shadow-ink/15 sm:p-3">
              <div className="mb-2 flex items-center justify-between px-1 font-mono text-[9px] uppercase text-muted-foreground sm:text-[10px]">
                <span>Featured system</span><span>01 / 03</span>
              </div>
              <div className="overflow-hidden bg-surface">
                <img src={featured.image} alt={featured.imageAlt} className="aspect-[9/16] w-full object-cover object-top" />
              </div>
              <figcaption className="flex items-end justify-between gap-3 px-1 pb-1 pt-3">
                <span className="font-display text-base font-bold text-ink sm:text-lg">{featured.name}</span>
                <span className="font-mono text-[9px] uppercase text-cobalt sm:text-[10px]">In daily use</span>
              </figcaption>
            </figure>
            <div className="absolute bottom-[10%] left-[0%] z-20 border border-ink/10 bg-acid px-4 py-3 text-ink shadow-lg shadow-ink/10 sm:left-[2%]">
              <p className="font-mono text-[9px] font-semibold uppercase">Technology with Purpose</p>
              <p className="mt-1 font-display text-sm font-bold">Solutions that move forward.</p>
            </div>
            <div className="absolute right-[5%] top-[14%] z-20 hidden border border-line bg-paper px-3 py-2 font-mono text-[10px] text-ink sm:block">
              SYSTEMS / PEOPLE / PROGRESS
            </div>
          </div>
        </Reveal>
      </div>
      <div className="relative z-10 border-t border-line bg-paper/80">
        <div className="mx-auto flex max-w-[96rem] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-4 font-mono text-[10px] uppercase text-muted-foreground sm:px-8 lg:px-12">
          <span className="text-cobalt">{site.centralMessage}</span>
          <a href="#problem" className="flex items-center gap-2 text-ink transition-colors hover:text-cobalt">Discover <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" /></a>
        </div>
      </div>
    </section>
  );
}

export function Problem() {
  return (
    <section id="problem" className="relative overflow-hidden bg-ink px-5 py-20 text-on-ink sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[96rem] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-4">
        <Reveal>
          <div className="lg:sticky lg:top-32">
            <p className="mb-5 font-mono text-xs font-semibold uppercase text-acid">The challenge / 01</p>
            <h2 className="font-display text-3xl font-semibold leading-[1.2] sm:text-4xl lg:text-5xl">{problem.lead}</h2>
            <p className="mt-8 max-w-lg border-l-2 border-coral pl-5 text-lg font-medium leading-7 text-acid">{problem.closing}</p>
          </div>
        </Reveal>
        <div className="border-t border-on-ink/20">
          {problem.points.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.04}>
              <article className="grid gap-3 border-b border-on-ink/20 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-7">
                <span className="font-mono text-sm text-acid">0{index + 1}</span>
                <div className="grid gap-3 sm:grid-cols-[1fr_1.1fr] sm:items-start">
                  <h3 className="flex items-center gap-3 font-display text-xl font-semibold"><Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-coral" />{title}</h3>
                  <p className="text-sm leading-6 text-on-ink/65">{text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-paper px-5 py-20 text-ink sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[96rem] lg:px-4">
        <Reveal><SectionHeading eyebrow="What we do / 02" title="Technology that fits your work." intro="From custom systems to practical guidance, we turn operational needs into useful digital tools." /></Reveal>
        <div className="grid gap-x-12 md:grid-cols-2">
          {services.map(({ icon: Icon, title, description, bullets }, index) => (
            <Reveal key={title} delay={index * 0.04}>
              <article className="group h-full border-t border-ink/20 py-7 transition-colors hover:border-cobalt sm:py-9">
                <div className="flex items-start gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-ink text-acid transition-colors group-hover:bg-cobalt"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <p className="font-mono text-xs font-semibold uppercase text-cobalt">0{index + 1}</p>
                      <MoveUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                    <h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">{title}</h3>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{description}</p>
                    <ul className="mt-5 grid gap-x-5 gap-y-2 sm:grid-cols-2">
                      {bullets.map((bullet) => <li key={bullet} className="flex gap-2 text-sm leading-5 text-ink/80"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />{bullet}</li>)}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="process" className="relative overflow-hidden bg-cobalt px-5 py-20 text-on-signal sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[96rem] lg:px-4">
        <Reveal>
          <div className="mb-12 grid gap-5 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div>
              <p className="mb-4 font-mono text-xs font-semibold uppercase text-acid">How we work / 03</p>
              <h2 className="max-w-3xl font-display text-3xl font-bold leading-[1.05] sm:text-4xl lg:text-5xl">From challenge to lasting solution.</h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-on-signal/75 lg:justify-self-end">A considered process keeps every step grounded in your organisation&apos;s needs.</p>
          </div>
        </Reveal>
        <div className="relative grid gap-0 border-y border-on-signal/25 sm:grid-cols-2 lg:grid-cols-5">
          <motion.div aria-hidden="true" initial={reduceMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1.1, ease: "easeOut" }} className="absolute left-0 right-0 top-0 hidden h-px origin-left bg-acid lg:block" />
          {process.steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.04}>
              <article className="relative h-full border-b border-on-signal/25 py-6 sm:px-5 lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0 lg:py-8">
                <span className="absolute -top-1.5 left-5 hidden h-3 w-3 rounded-full border-2 border-acid bg-cobalt lg:block lg:first:left-0" />
                <p className="font-mono text-4xl font-semibold text-acid">{step.number}</p>
                <h3 className="mt-5 font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-on-signal/75">{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 font-mono text-xs font-semibold uppercase text-acid">{process.closing}</p>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="overflow-hidden bg-surface px-5 py-20 text-ink sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[96rem] lg:px-4">
        <Reveal><SectionHeading eyebrow="Selected work / 04" title={work.title} intro={work.subtitle} /></Reveal>
        <div className="grid gap-9 md:grid-cols-3 md:gap-6 lg:gap-10">
          {work.items.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.06}>
              <article className="group h-full border-t border-ink/20 pt-5">
                <div className="mb-5 flex items-center justify-between gap-3 font-mono text-[10px] uppercase text-muted-foreground">
                  <span>Project / 0{index + 1}</span><MoveUpRight aria-hidden="true" className="h-4 w-4 text-cobalt transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <div className="relative mx-auto mb-6 max-w-[16rem] overflow-hidden border border-ink/15 bg-ink p-2 shadow-xl shadow-ink/10 sm:p-3">
                  <div className="mb-2 flex items-center gap-1.5 px-1" aria-hidden="true"><span className="h-1.5 w-1.5 rounded-full bg-coral" /><span className="h-1.5 w-1.5 rounded-full bg-acid" /><span className="h-1.5 w-1.5 rounded-full bg-cobalt" /></div>
                  <div className="overflow-hidden bg-paper">
                    <img src={item.image} alt={item.imageAlt} loading="lazy" className="aspect-[9/16] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]" />
                  </div>
                </div>
                <p className="font-mono text-[10px] font-semibold uppercase text-cobalt">{item.tag}</p>
                <h3 className="mt-2 font-display text-2xl font-bold">{item.name}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
                <ul className="mt-5 space-y-2 border-t border-ink/15 pt-4">
                  {item.features.map((feature) => <li key={feature} className="flex gap-2 text-sm leading-5 text-ink/80"><Check aria-hidden="true" className="h-4 w-4 shrink-0 text-cobalt" />{feature}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyTackTech() {
  return (
    <section className="bg-acid px-5 py-20 text-ink sm:px-8 lg:py-24">
      <div className="mx-auto max-w-[96rem] lg:px-4">
        <Reveal><SectionHeading eyebrow="Why TackTech / 05" title="Built with purpose. Delivered with care." /></Reveal>
        <div className="grid border-t border-ink/25 sm:grid-cols-2 lg:grid-cols-3">
          {whyItems.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.04}>
              <article className="h-full border-b border-ink/25 py-6 sm:px-6 sm:first:pl-0 sm:nth-[2]:border-l sm:nth-[2]:pl-6 lg:nth-[2]:border-l-0 lg:nth-[2]:pl-6 lg:nth-[3]:border-l lg:nth-[3]:pl-6">
                <div className="flex items-center justify-between gap-4">
                  <Icon aria-hidden="true" className="h-5 w-5 text-cobalt" />
                  <span className="font-mono text-xs text-ink/50">0{index + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/75">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhoWeServe() {
  return (
    <section className="bg-ink px-5 py-20 text-on-ink sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[96rem] lg:px-4">
        <Reveal><SectionHeading eyebrow="Who we serve / 06" title="For organisations moving forward." dark /></Reveal>
        <div className="grid border-t border-on-ink/20 sm:grid-cols-2 lg:grid-cols-4">
          {markets.map(({ icon: Icon, label }, index) => (
            <Reveal key={label} delay={index * 0.03}>
              <div className="flex min-h-20 items-center gap-4 border-b border-on-ink/20 py-4 sm:px-4 lg:min-h-24 lg:first:pl-0">
                <span className="font-mono text-xs text-acid">0{index + 1}</span>
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-coral" />
                <p className="text-sm font-medium leading-5">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 max-w-2xl font-display text-xl font-semibold leading-snug text-acid sm:text-2xl">{whoWeServeClosing}</p>
      </div>
    </section>
  );
}

export function FiveTs() {
  return (
    <section className="bg-paper px-5 py-16 text-ink sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[96rem] lg:px-4">
        <p className="mb-7 font-mono text-xs font-semibold uppercase text-cobalt">The Five Ts / 07</p>
        <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-5">
          {fiveTs.map(({ word, text }, index) => (
            <motion.div key={word} whileHover={{ y: -3 }} className="group border-t border-ink/20 py-5 sm:px-4 lg:first:pl-0 lg:last:pr-0">
              <p className="font-mono text-xs font-semibold text-coral">0{index + 1}</p>
              <h3 className="mt-2 font-display text-lg font-bold transition-colors group-hover:text-cobalt">{word}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="bg-surface px-5 py-20 text-ink sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[96rem] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-4">
        <Reveal>
          <div>
            <p className="mb-5 font-mono text-xs font-semibold uppercase text-cobalt">About TackTech / 08</p>
            <h2 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl">Technology with purpose, from Kenya.</h2>
            <p className="mt-6 font-mono text-xs font-semibold uppercase text-muted-foreground">{about.established}</p>
          </div>
        </Reveal>
        <div className="grid gap-8 sm:grid-cols-2">
          <Reveal>
            <article className="h-full border-t-2 border-cobalt pt-5">
              <p className="font-mono text-xs font-semibold uppercase text-cobalt">01 / Our vision</p>
              <h3 className="mt-3 font-display text-2xl font-bold">Our vision</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{about.vision}</p>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="h-full border-t-2 border-coral pt-5">
              <p className="font-mono text-xs font-semibold uppercase text-coral">02 / Our mission</p>
              <h3 className="mt-3 font-display text-2xl font-bold">Our mission</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{about.mission}</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-coral px-5 py-16 text-ink sm:px-8 lg:py-20">
      <div className="mx-auto flex max-w-[96rem] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:px-4">
        <h2 className="max-w-4xl font-display text-3xl font-bold leading-[1.08] sm:text-4xl lg:text-5xl">{closingCta.headline}</h2>
        <Button asChild size="lg" className="h-12 shrink-0 bg-ink px-6 text-on-ink hover:bg-ink-raised">
          <a href={closingCta.button.href}>{closingCta.button.label}<ArrowRight aria-hidden="true" /></a>
        </Button>
      </div>
    </section>
  );
}

export function Contact() {
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", organisation: "", email: "", orgType: "", message: "" },
  });

  function onSubmit(values: ContactValues) {
    void values;
    toast.success(contact.successTitle, { description: contact.successText });
    form.reset();
  }

  return (
    <section id="contact" className="bg-paper px-5 py-20 text-ink sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[96rem] lg:px-4">
        <Reveal><SectionHeading eyebrow="Contact / 09" title={contact.title} intro={contact.subtitle} /></Reveal>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <aside className="relative overflow-hidden bg-ink p-6 text-on-ink sm:p-8 lg:p-10">
            <div className="absolute right-0 top-0 h-20 w-20 border-b border-l border-acid/60" aria-hidden="true" />
            <p className="font-mono text-xs font-semibold uppercase text-acid">Get in touch</p>
            <h3 className="mt-4 max-w-md font-display text-3xl font-bold leading-tight">Let’s talk about what you’re building.</h3>
            <div className="mt-8 space-y-5">
              <a className="block border-b border-on-ink/20 pb-4 text-sm transition-colors hover:text-acid" href={`mailto:${site.email}`}>
                <span className="mb-1 block font-mono text-[10px] uppercase text-on-ink/55">Email</span>{site.email}
              </a>
              <a className="block border-b border-on-ink/20 pb-4 text-sm transition-colors hover:text-acid" href={`tel:${site.phone.replaceAll(" ", "")}`}>
                <span className="mb-1 block font-mono text-[10px] uppercase text-on-ink/55">Phone</span>{site.phone}
              </a>
              <p className="text-sm"><span className="mb-1 block font-mono text-[10px] uppercase text-on-ink/55">Location</span>{site.location}</p>
            </div>
            <Button asChild variant="outline" className="mt-8 border-on-ink/35 bg-transparent text-on-ink hover:bg-on-ink/10 hover:text-on-ink">
              <a href={site.whatsappUrl} target="_blank" rel="noreferrer">{contact.whatsappLabel}<MoveUpRight aria-hidden="true" /></a>
            </Button>
          </aside>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="grid gap-x-5 gap-y-5 border-t border-ink/20 pt-6 sm:grid-cols-2 sm:pt-8">
            <div className="space-y-2">
              <Label htmlFor="contact-name">Name</Label>
              <Input id="contact-name" autoComplete="name" aria-invalid={Boolean(form.formState.errors.name)} className="border-line bg-surface text-ink placeholder:text-muted-foreground focus-visible:ring-cobalt" {...form.register("name")} />
              {form.formState.errors.name ? <p className="text-sm text-destructive">{form.formState.errors.name.message}</p> : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-organisation">Organisation</Label>
              <Input id="contact-organisation" autoComplete="organization" aria-invalid={Boolean(form.formState.errors.organisation)} className="border-line bg-surface text-ink placeholder:text-muted-foreground focus-visible:ring-cobalt" {...form.register("organisation")} />
              {form.formState.errors.organisation ? <p className="text-sm text-destructive">{form.formState.errors.organisation.message}</p> : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input id="contact-email" type="email" autoComplete="email" aria-invalid={Boolean(form.formState.errors.email)} className="border-line bg-surface text-ink placeholder:text-muted-foreground focus-visible:ring-cobalt" {...form.register("email")} />
              {form.formState.errors.email ? <p className="text-sm text-destructive">{form.formState.errors.email.message}</p> : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-org-type">Organisation type</Label>
              <Controller control={form.control} name="orgType" render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="contact-org-type" aria-invalid={Boolean(form.formState.errors.orgType)} className="border-line bg-surface text-ink"><SelectValue placeholder={contact.orgTypePlaceholder} /></SelectTrigger>
                  <SelectContent>{orgTypeOptions.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent>
                </Select>
              )} />
              {form.formState.errors.orgType ? <p className="text-sm text-destructive">{form.formState.errors.orgType.message}</p> : null}
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="contact-message">What do you need?</Label>
              <Textarea id="contact-message" rows={5} aria-invalid={Boolean(form.formState.errors.message)} className="border-line bg-surface text-ink placeholder:text-muted-foreground focus-visible:ring-cobalt" {...form.register("message")} />
              {form.formState.errors.message ? <p className="text-sm text-destructive">{form.formState.errors.message.message}</p> : null}
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" size="lg" disabled={form.formState.isSubmitting} className="h-12 px-6">
                {form.formState.isSubmitting ? "Sending…" : contact.submitLabel}<ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink px-5 py-10 text-on-ink sm:px-8">
      <div className="mx-auto max-w-[96rem] lg:px-4">
        <div className="flex flex-col gap-8 border-b border-on-ink/20 pb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo variant="full-reverse" className="h-10" />
            <p className="mt-3 font-mono text-[10px] uppercase text-on-ink/60">{site.fiveTsLine}</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
            {navLinks.map((link) => <a key={link.href} href={link.href} className="text-sm text-on-ink/70 transition-colors hover:text-acid">{link.label}</a>)}
          </nav>
        </div>
        <div className="flex flex-col gap-2 pt-5 font-mono text-[10px] uppercase text-on-ink/55 sm:flex-row sm:items-center sm:justify-between">
          <p>{site.copyright}</p>
          <a href="#home" className="flex items-center gap-2 transition-colors hover:text-acid">Back to top <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 -rotate-45" /></a>
        </div>
      </div>
    </footer>
  );
}