import { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import {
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import {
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
  whyItems,
  work,
  type ContactFormValues,
} from "@/data/content";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  organisation: z.string().trim().min(1, "Please enter your organisation."),
  email: z.string().trim().email("Enter a valid email address."),
  orgType: z.string().min(1, "Choose an organisation type."),
  message: z.string().trim().min(1, "Tell us what you need."),
});

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-3xl">
      <h2 className="font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 8);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-shadow duration-200 ${
        scrolled
          ? "border-line bg-background/95 shadow-sm backdrop-blur"
          : "border-transparent bg-background"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#home" aria-label="TackTech home" className="shrink-0">
          <Logo variant="full" className="hidden h-10 sm:block" />
          <Logo variant="icon" className="h-10 w-10 sm:hidden" />
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-navy transition-colors hover:text-teal"
            >
              {link.label}
            </a>
          ))}
          <Button asChild size="sm" className="ml-1">
            <a href="#contact">
              Book a free consultation
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open navigation"
              className="text-navy hover:bg-mist hover:text-teal md:hidden"
            >
              <Menu aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(22rem,90vw)] bg-background">
            <SheetHeader className="border-b border-line pb-5 text-left">
              <SheetTitle>
                <Logo variant="full" className="h-10" />
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="mt-6 flex flex-col">
              {navLinks.map((link) => (
                <SheetClose asChild key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-line py-4 text-base font-medium text-navy"
                  >
                    {link.label}
                    <ChevronRight aria-hidden="true" className="h-4 w-4 text-teal" />
                  </a>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <Button asChild className="mt-6">
                  <a href="#contact" onClick={() => setOpen(false)}>
                    Book a free consultation
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function Hero() {
  const featured = work.items[0];
  if (!featured) return null;

  return (
    <section
      id="home"
      className="bg-gradient-to-br from-background via-background to-mist"
    >
      <div className="mx-auto grid min-h-0 max-w-7xl items-center gap-8 px-5 py-8 sm:min-h-[calc(100svh-8rem)] sm:grid-cols-[0.9fr_1.1fr] sm:gap-6 sm:px-8 sm:py-8 lg:min-h-[calc(100svh-10rem)] lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 lg:py-10">
        <Reveal className="max-w-2xl">
          <h1 className="font-display text-4xl font-bold leading-[1.05] text-navy lg:text-7xl">
            Technology with <span className="text-teal">Purpose.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate lg:mt-6 lg:text-xl lg:leading-8">
            {hero.supporting}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <Button asChild size="lg" className="h-11 px-4 text-sm">
              <a href={hero.primaryCta.href}>
                {hero.primaryCta.label}
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 border-navy/25 bg-background px-4 text-sm text-navy hover:border-teal hover:bg-mist hover:text-teal"
            >
              <a href={hero.secondaryCta.href}>{hero.secondaryCta.label}</a>
            </Button>
          </div>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-2xl" delay={0.05}>
          <figure>
            <div className="overflow-hidden rounded-xl border border-line bg-background p-2 shadow-xl shadow-navy/10 sm:p-3 lg:rotate-1">
              <div className="flex h-9 items-center gap-2 border-b border-line px-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-mist ring-1 ring-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-mist ring-1 ring-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-mist ring-1 ring-line" />
                <span className="ml-2 h-5 flex-1 rounded-md bg-mist" />
              </div>
              <img
                src={featured.image}
                alt={featured.imageAlt}
                fetchPriority="high"
                className="block h-56 w-full rounded-b-lg object-cover object-top sm:h-64 lg:h-auto lg:max-h-[34rem] lg:object-contain"
              />
            </div>
            <figcaption className="mt-4 text-sm font-medium text-slate">
              Radiance, in daily use.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

export function ProofStrip() {
  const facts = [site.established, "Based in Kenya", site.liveSystems];

  return (
    <section aria-label="TackTech at a glance" className="border-y border-line bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-line px-5 sm:px-8">
        {facts.map((fact) => (
          <p key={fact} className="py-3 text-center text-xs font-medium leading-5 text-slate sm:py-4 sm:text-sm">
            {fact}
          </p>
        ))}
      </div>
    </section>
  );
}

export function Problem() {
  return (
    <section id="problem" className="bg-mist px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading title={problem.lead} description={problem.supporting} />
        </Reveal>
        <div className="grid gap-x-7 sm:grid-cols-2 lg:grid-cols-5">
          {problem.points.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.03}>
              <article className="flex h-full gap-4 border-t border-line py-5 lg:flex-col lg:gap-3">
                <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                <div>
                  <h3 className="font-display text-base font-semibold text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate">{text}</p>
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
    <section id="services" className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading title="What we build." />
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
          {services.map(({ icon: Icon, title, description, bullets }, index) => (
            <Reveal key={title} delay={index * 0.035}>
              <a
                href="#contact"
                className="group flex h-full flex-col rounded-xl border border-transparent border-t-2 border-t-transparent bg-mist p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-line hover:border-t-teal hover:shadow-md focus-visible:outline-teal"
              >
                <Icon aria-hidden="true" className="h-6 w-6 text-teal" />
                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-navy">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate">{description}</p>
                <ul className="mt-5 space-y-2">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2 text-sm leading-5 text-navy">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-teal">
                  Talk with us
                  <MoveUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="bg-mist px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading title={work.title} />
        </Reveal>
        <div className="space-y-14 lg:space-y-20">
          {work.items.map((item, index) => (
            <Reveal key={item.name}>
              <article className="grid items-center gap-7 lg:grid-cols-2 lg:gap-14">
                <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                  <figure className="overflow-hidden rounded-xl border border-line bg-background p-2 shadow-lg shadow-navy/5 transition-transform duration-300 hover:-translate-y-1 sm:p-3">
                    <div className="mb-2 flex h-7 items-center gap-1.5 border-b border-line px-1" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-mist ring-1 ring-line" />
                      <span className="h-2 w-2 rounded-full bg-mist ring-1 ring-line" />
                      <span className="h-2 w-2 rounded-full bg-mist ring-1 ring-line" />
                    </div>
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="block h-auto max-h-[34rem] w-full rounded-b-lg object-contain object-top"
                    />
                  </figure>
                </div>
                <div>
                  <p className="text-sm font-semibold text-teal">{item.tag}</p>
                  <h3 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
                    {item.name}
                  </h3>
                  <dl className="mt-7 divide-y divide-line border-y border-line">
                    <div className="py-4 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-5">
                      <dt className="text-sm font-semibold text-navy">The problem</dt>
                      <dd className="mt-1 text-sm leading-6 text-slate sm:mt-0">{item.problem}</dd>
                    </div>
                    <div className="py-4 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-5">
                      <dt className="text-sm font-semibold text-navy">What we built</dt>
                      <dd className="mt-1 text-sm leading-6 text-slate sm:mt-0">{item.solution}</dd>
                    </div>
                    <div className="py-4 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-5">
                      <dt className="text-sm font-semibold text-navy">What it does for them</dt>
                      <dd className="mt-1 text-sm leading-6 text-slate sm:mt-0">{item.outcome}</dd>
                    </div>
                  </dl>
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
  return (
    <section id="process" className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading title="How we work." />
        </Reveal>
        <div className="relative">
          <div aria-hidden="true" className="absolute bottom-5 left-[0.45rem] top-2 w-px bg-line lg:bottom-auto lg:left-0 lg:right-0 lg:top-2 lg:h-px lg:w-auto" />
          <ol className="grid gap-7 lg:grid-cols-5 lg:gap-5">
            {process.steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.035}>
                <li className="relative pl-9 lg:pl-0 lg:pt-8">
                  <span className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-teal bg-background lg:top-0">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-slate">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        <p className="mt-9 border-l-2 border-gold pl-4 text-base font-medium text-navy">
          {process.closing}
        </p>
      </div>
    </section>
  );
}

export function WhyTackTech() {
  return (
    <section className="bg-mist px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading title="Built with purpose. Delivered with care." />
        </Reveal>
        <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {whyItems.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.03}>
              <article className="h-full border-b border-line py-5 sm:px-5 sm:first:pl-0 lg:py-6">
                <Icon aria-hidden="true" className="h-5 w-5 text-teal" />
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2" aria-label="TackTech values">
            {fiveTs.map((value, index) => (
              <span key={value.word} className="inline-flex items-center gap-3">
                {index > 0 ? <span aria-hidden="true" className="text-gold">·</span> : null}
                <span className="text-sm font-semibold text-navy">{value.word}</span>
              </span>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-slate sm:text-base">
            We identify challenges, build practical technology and help organisations operate better.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function WhoWeServe() {
  return (
    <section className="bg-background px-5 py-14 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading title="Who we work with." />
        </Reveal>
        <div className="flex flex-wrap gap-3">
          {markets.map(({ icon: Icon, label }, index) => (
            <Reveal key={label} delay={index * 0.02}>
              <span className="inline-flex items-center gap-2 rounded-full border border-teal/40 px-4 py-2.5 text-sm font-medium text-navy">
                <Icon aria-hidden="true" className="h-4 w-4 text-teal" />
                {label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      organisation: "",
      email: "",
      orgType: "",
      message: "",
    },
  });

  const onSubmit = (_values: ContactFormValues) => {
    toast.success(contact.successTitle, { description: contact.successText });
  };

  return (
    <section id="contact" className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading title={contact.title} description={contact.subtitle} />
        </Reveal>
        <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold text-navy">Email</p>
                <a className="mt-1 inline-block text-slate underline decoration-line underline-offset-4 hover:text-teal" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </div>
              <div>
                <p className="text-sm font-semibold text-navy">Phone</p>
                <a className="mt-1 inline-block text-slate hover:text-teal" href={`tel:${site.phone.replaceAll(" ", "")}`}>
                  {site.phone}
                </a>
              </div>
              <Button asChild variant="outline" className="border-teal text-teal hover:bg-mist hover:text-teal">
                <a href={site.whatsappUrl} target="_blank" rel="noreferrer">
                  {contact.whatsappLabel}
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <div>
                <p className="text-sm font-semibold text-navy">Location</p>
                <p className="mt-1 text-slate">{site.location}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.04}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5 rounded-xl bg-mist p-5 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} {...register("name")} />
                  {errors.name ? <p id="name-error" className="text-sm text-destructive">{errors.name.message}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="organisation">Organisation</Label>
                  <Input id="organisation" autoComplete="organization" aria-invalid={Boolean(errors.organisation)} aria-describedby={errors.organisation ? "organisation-error" : undefined} {...register("organisation")} />
                  {errors.organisation ? <p id="organisation-error" className="text-sm text-destructive">{errors.organisation.message}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />
                  {errors.email ? <p id="email-error" className="text-sm text-destructive">{errors.email.message}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="orgType">Organisation type</Label>
                  <Controller
                    control={control}
                    name="orgType"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger id="orgType" aria-invalid={Boolean(errors.orgType)} aria-describedby={errors.orgType ? "orgType-error" : undefined}>
                          <SelectValue placeholder={contact.orgTypePlaceholder} />
                        </SelectTrigger>
                        <SelectContent>
                          {orgTypeOptions.map((option) => (
                            <SelectItem key={option} value={option}>{option}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.orgType ? <p id="orgType-error" className="text-sm text-destructive">{errors.orgType.message}</p> : null}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">What do you need?</Label>
                <Textarea id="message" rows={5} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} {...register("message")} />
                {errors.message ? <p id="message-error" className="text-sm text-destructive">{errors.message.message}</p> : null}
              </div>
              <Button type="submit" className="h-11 px-5">
                {contact.submitLabel}
                <ArrowRight aria-hidden="true" />
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy px-5 py-10 text-background sm:px-8 sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Logo variant="full-reverse" className="h-10" />
          <p className="mt-3 text-sm text-background/75">{site.tagline}</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-background/80 transition-colors hover:text-background">
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-sm text-background/65">{site.copyright}</p>
      </div>
    </footer>
  );
}