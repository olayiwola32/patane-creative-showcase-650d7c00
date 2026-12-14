import { ArrowRight, Check, ChevronRight, CircleHelp, ListChecks, Target, Wrench } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Reveal from "@/components/Reveal";
import ContentCta from "@/components/ContentCta";
import { articles } from "@/data/articles";
import { getServiceBySlug } from "@/data/services";
import NotFound from "@/pages/NotFound";

const ServiceDetail = () => {
  const { slug = "" } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFound />;

  const relatedServices = service.relatedServices.map(getServiceBySlug).filter(Boolean);
  const relatedArticles = service.relatedArticles.map((articleSlug) => articles.find((article) => article.slug === articleSlug)).filter(Boolean);

  return (
    <div>
      <section className="bg-primary py-12 text-primary-foreground md:py-16">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-xs text-primary-foreground/65">
            <Link to="/" className="transition-colors hover:text-accent">Home</Link><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link to="/services" className="transition-colors hover:text-accent">Services</Link><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span aria-current="page" className="text-primary-foreground">{service.name}</span>
          </nav>
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-accent">{service.category}</p>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-5xl">{service.name}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-primary-foreground/80">{service.description}</p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-secondary py-12 md:py-16">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent">The direct answer</p>
            <h2 className="mb-5 text-3xl font-bold">What is {service.name}?</h2>
            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{service.definition}</p>
          </Reveal>
          <Reveal delay={0.1} className="border-l-2 border-accent pl-5">
            <Target className="mb-4 h-6 w-6 text-accent" aria-hidden="true" />
            <h2 className="mb-3 text-xl font-semibold">Who needs this service?</h2>
            <p className="leading-relaxed text-muted-foreground">{service.audience}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2">
          <Reveal>
            <div className="mb-5 flex items-center gap-3"><Wrench className="h-5 w-5 text-accent" /><h2 className="text-2xl font-bold">Problems this service addresses</h2></div>
            <ul className="space-y-4">{service.problems.map((problem) => <li key={problem} className="flex gap-3 border-t border-border pt-4 leading-relaxed text-muted-foreground"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />{problem}</li>)}</ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mb-5 flex items-center gap-3"><ListChecks className="h-5 w-5 text-accent" /><h2 className="text-2xl font-bold">What the service can include</h2></div>
            <ul className="space-y-4">{service.deliverables.map((deliverable) => <li key={deliverable} className="flex gap-3 border-t border-border pt-4 leading-relaxed text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{deliverable}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Reveal><p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent">A transparent method</p><h2 className="mb-10 text-3xl font-bold">How the service works</h2></Reveal>
          <ol className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">{service.process.map((step, index) => <li key={step.title}><Reveal delay={index * 0.08} className="h-full border-t border-border pt-5"><span className="mb-5 block text-sm font-semibold text-accent">{String(index + 1).padStart(2, "0")}</span><h3 className="mb-3 text-xl font-semibold">{step.title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p></Reveal></li>)}</ol>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal><p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent">Practical value</p><h2 className="text-3xl font-bold">Benefits and intended outcomes</h2><p className="mt-4 leading-relaxed text-muted-foreground">The work is scoped around your actual store and requirements. These are intended improvements, not guaranteed rankings, revenue, or conversion figures.</p></Reveal>
          <ul className="grid gap-5 sm:grid-cols-2">{service.benefits.map((benefit, index) => <li key={benefit}><Reveal delay={index * 0.07} className="h-full bg-secondary p-5"><Check className="mb-4 h-5 w-5 text-accent" /><p className="leading-relaxed text-muted-foreground">{benefit}</p></Reveal></li>)}</ul>
        </div>
      </section>

      <section className="border-y border-border bg-secondary py-16 md:py-24">
        <div className="container mx-auto max-w-4xl px-4">
          <Reveal><div className="mb-9 flex items-center gap-3"><CircleHelp className="h-6 w-6 text-accent" /><h2 className="text-3xl font-bold">Questions about {service.name}</h2></div></Reveal>
          <div className="divide-y divide-border border-y border-border">{service.faqs.map((faq, index) => <Reveal key={faq.question} delay={index * 0.04}><details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-lg font-semibold"><span>{faq.question}</span><span className="text-2xl font-normal text-accent transition-transform group-open:rotate-45" aria-hidden="true">+</span></summary><p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{faq.answer}</p></details></Reveal>)}</div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Reveal><p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent">Continue exploring</p><h2 className="mb-9 text-3xl font-bold">Related services and practical guides</h2></Reveal>
          <div className="grid gap-10 lg:grid-cols-2">
            <div><h3 className="mb-4 text-lg font-semibold">Related services</h3><ul className="border-t border-border">{relatedServices.map((related) => related && <li key={related.slug}><Link to={`/services/${related.slug}`} className="group flex items-center justify-between gap-4 border-b border-border py-4"><span><span className="block font-medium transition-colors group-hover:text-accent">{related.name}</span><span className="mt-1 block text-sm text-muted-foreground">{related.category}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" /></Link></li>)}</ul></div>
            <div><h3 className="mb-4 text-lg font-semibold">Educational resources</h3><ul className="border-t border-border">{relatedArticles.map((article) => article && <li key={article.slug}><Link to={`/resources/${article.slug}`} className="group flex items-center justify-between gap-4 border-b border-border py-4"><span><span className="block font-medium transition-colors group-hover:text-accent">{article.title}</span><span className="mt-1 block text-sm text-muted-foreground">{article.readingTime}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" /></Link></li>)}</ul></div>
          </div>
          <Reveal delay={0.1}><Link to="/services" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent">View all QOA services <ArrowRight className="h-4 w-4" /></Link></Reveal>
        </div>
      </section>

      <ContentCta title={`Discuss ${service.name} for your business`} description="Share your current platform, goals, and challenges. We can identify the most relevant scope without assuming every store needs the same work." />
    </div>
  );
};

export default ServiceDetail;
