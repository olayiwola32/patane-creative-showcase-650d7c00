import { Link } from "react-router-dom";
import { ArrowRight, Check, FileText, Mail, Linkedin, Globe, Search, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import { careerCategory, careerDescription, careerServiceImage, careerGroups, careerInquiryUrl, careerProcess, careerDifferentiators, careerAudiences } from "@/data/careerServices";

const icons = [FileText, Mail, Linkedin, Globe, Search, Compass];

const CareerServices = () => (
  <div>
    <section className="bg-primary py-16 text-primary-foreground md:py-20">
      <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.12em] text-accent">{careerCategory}</p>
          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">Build a Stronger Professional Identity. Open Doors to Better Opportunities.</h1>
          <p className="mb-8 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">From ATS-optimized resumes and compelling cover letters to LinkedIn optimization, personal portfolios and job application support, we help you position yourself for the opportunities ahead.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg"><Link to={careerInquiryUrl()}>Get Career Support <ArrowRight /></Link></Button>
            <Button asChild variant="outline" size="lg" className="border-primary-foreground/40 bg-primary-foreground/5 text-primary-foreground hover:bg-primary-foreground hover:text-primary"><a href="#career-overview">Explore Our Services</a></Button>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <figure className="overflow-hidden rounded-lg border border-primary-foreground/15">
            <img src={careerServiceImage} alt="A professional reviewing her career documents and portfolio in a warm, modern office" width={1472} height={1104} className="aspect-[4/3] w-full object-cover" />
            <figcaption className="border-t border-primary-foreground/15 px-5 py-4 text-sm text-primary-foreground/80">Your experience. A clearer story. A stronger professional presence.</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>

    <section id="career-overview" className="scroll-mt-24 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <Reveal><div className="mb-10 max-w-3xl"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent">Six ways to move forward</p><h2 className="mb-5 text-3xl font-bold md:text-4xl">Your Experience Deserves the Right Presentation. Let's Make It Count.</h2><p className="leading-relaxed text-muted-foreground">{careerDescription}</p></div></Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {careerGroups.map((group, index) => { const Icon = icons[index]; return (
            <Reveal key={group.id} delay={(index % 3) * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[var(--shadow-medium)]">
                <div className="mb-5 flex items-center justify-between"><Icon className="h-7 w-7 text-accent" aria-hidden="true" /><span className="text-xs font-semibold text-muted-foreground">0{index + 1}</span></div>
                <h3 className="mb-3 text-xl font-semibold">{group.title}</h3><p className="mb-6 text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                <a href={`#${group.id}`} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent">Explore {group.shortTitle.toLowerCase()} <ArrowRight className="h-4 w-4" /></a>
              </article>
            </Reveal>
          ); })}
        </div>
      </div>
    </section>

    <section className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto px-4">
        <Reveal><h2 className="mb-10 text-3xl font-bold md:text-4xl">Career support, tailored to what you need.</h2></Reveal>
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
          {careerGroups.map((group) => (
            <Reveal key={group.id}>
              <article id={group.id} className="scroll-mt-28 border-t border-border pt-6">
                <h3 className="mb-3 text-xl font-semibold">{group.title}</h3><p className="mb-5 text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                <ul className="mb-6 space-y-3">{group.items.map((item) => <li key={item} className="flex gap-3 text-sm text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{item}</li>)}</ul>
                <Button asChild variant="outline"><Link to={careerInquiryUrl(group.inquiry)}>Discuss {group.shortTitle.toLowerCase()} <ArrowRight /></Link></Button>
                {group.id === "portfolio-websites" && <p className="mt-4 text-sm text-muted-foreground">Explore our <Link to="/portfolio" className="font-medium text-accent underline underline-offset-4">existing website project work</Link> and <Link to="/services/wix-website-development" className="font-medium text-accent underline underline-offset-4">Wix development capabilities</Link>.</p>}
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-12 rounded-lg border border-border bg-background p-5 text-sm leading-relaxed text-muted-foreground">ATS checks are compatibility assessments and optimization, not a guarantee of passage through every employer’s screening system. Career support does not guarantee interviews, offers or job placement. Application submission support is agreed with you in advance; you remain in control of your applications.</p>
      </div>
    </section>

    <section className="py-16 md:py-24">
      <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2">
        <Reveal><p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent">Why choose QOA Creative Tech?</p><h2 className="mb-5 text-3xl font-bold md:text-4xl">Professional presentation, with a personal approach.</h2><p className="mb-6 leading-relaxed text-muted-foreground">Your goals guide the work. We connect clear writing, thoughtful positioning and practical digital skills to help your professional assets tell a consistent story.</p><Link to="/about" className="inline-flex items-center gap-2 font-semibold text-accent">Meet QOA Creative Tech <ArrowRight className="h-4 w-4" /></Link></Reveal>
        <Reveal><ul className="divide-y divide-border border-y border-border">{careerDifferentiators.map((item) => <li key={item} className="flex gap-3 py-4 text-sm font-medium"><Check className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />{item}</li>)}</ul></Reveal>
      </div>
    </section>

    <section className="bg-primary py-16 text-primary-foreground md:py-24">
      <div className="container mx-auto px-4"><Reveal><p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent">Our process</p><h2 className="mb-10 text-3xl font-bold md:text-4xl">A clear path from discovery to delivery.</h2></Reveal>
        <ol className="grid gap-y-6 sm:grid-cols-2 lg:grid-cols-5">{careerProcess.map((step, index) => <li key={step.title}><Reveal delay={index * 0.06}><div className="border-l border-primary-foreground/25 px-5 py-3"><span className="mb-5 block text-sm font-semibold text-accent">0{index + 1}</span><h3 className="mb-3 text-lg font-semibold">{step.title}</h3><p className="text-sm leading-relaxed text-primary-foreground/75">{step.description}</p></div></Reveal></li>)}</ol>
      </div>
    </section>

    <section className="py-16 md:py-24"><div className="container mx-auto px-4"><Reveal><p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent">Who we help</p><h2 className="mb-9 text-3xl font-bold md:text-4xl">Support for every stage of your career.</h2><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{careerAudiences.map((audience) => <li key={audience} className="rounded-lg border border-border px-5 py-4 text-sm font-medium">{audience}</li>)}</ul></Reveal></div></section>

    <section className="bg-secondary py-16 md:py-24"><div className="container mx-auto grid items-center gap-8 px-4 lg:grid-cols-[1fr_auto]"><Reveal><h2 className="mb-5 max-w-3xl text-3xl font-bold md:text-4xl">Your Next Career Opportunity Starts With How You Present Yourself.</h2><p className="max-w-2xl leading-relaxed text-muted-foreground">Whether you need a stronger resume, a professionally optimized LinkedIn profile, a personal portfolio or support navigating job opportunities, let's build a professional presence that reflects your true value.</p></Reveal><Reveal><Button asChild variant="hero" size="lg" className="h-auto whitespace-normal py-3 text-center"><Link to={careerInquiryUrl()}>Start Your Career Transformation <ArrowRight className="shrink-0" /></Link></Button></Reveal></div></section>
  </div>
);
export default CareerServices;
