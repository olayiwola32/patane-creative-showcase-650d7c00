import { ArrowLeft, ArrowRight, Check, ChevronRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Reveal from "@/components/Reveal";
import ContentCta from "@/components/ContentCta";
import { getArticleBySlug } from "@/data/articles";
import { getServiceBySlug } from "@/data/services";
import NotFound from "@/pages/NotFound";

const Article = () => {
  const { slug = "" } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) return <NotFound />;

  const relatedServices = article.relatedServices.map(getServiceBySlug).filter(Boolean);
  const formattedDate = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${article.publishedAt}T00:00:00Z`));
  const formattedUpdatedDate = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${article.updatedAt}T00:00:00Z`));

  return (
    <div>
      <article>
        <header className="bg-primary py-12 text-primary-foreground md:py-16">
          <div className="container mx-auto px-4">
            <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-xs text-primary-foreground/65"><Link to="/" className="hover:text-accent">Home</Link><ChevronRight className="h-3.5 w-3.5" /><Link to="/resources" className="hover:text-accent">Resources</Link><ChevronRight className="h-3.5 w-3.5" /><span aria-current="page" className="text-primary-foreground">{article.title}</span></nav>
            <Reveal><p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-accent">{article.category}</p><h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-5xl">{article.title}</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-primary-foreground/80">{article.description}</p><div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-primary-foreground/65"><span>By <Link to="/about" className="font-medium text-primary-foreground hover:text-accent">Qudus Olayiwola</Link>, QOA Creative Tech</span><span>Published <time dateTime={article.publishedAt}>{formattedDate}</time></span><span>{article.readingTime}</span></div></Reveal>
          </div>
        </header>

        <div className="container mx-auto max-w-4xl px-4 py-14 md:py-20">
          <Reveal><div className="mb-12 space-y-5 text-lg leading-relaxed text-muted-foreground">{article.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></Reveal>
          <Reveal><aside className="mb-14 border-l-2 border-accent bg-secondary p-6 md:p-8" aria-labelledby="key-takeaways"><h2 id="key-takeaways" className="mb-5 text-2xl font-bold">Key takeaways</h2><ul className="space-y-3">{article.takeaways.map((takeaway) => <li key={takeaway} className="flex gap-3 leading-relaxed text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-accent" />{takeaway}</li>)}</ul></aside></Reveal>

          <div className="space-y-14">{article.sections.map((section, index) => <Reveal key={section.heading}><section aria-labelledby={`article-section-${index}`}><h2 id={`article-section-${index}`} className="mb-5 text-3xl font-bold leading-tight">{section.heading}</h2>{section.paragraphs && <div className="space-y-5 text-[1.05rem] leading-relaxed text-muted-foreground">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>}{section.bullets && <ul className="my-6 space-y-3">{section.bullets.map((bullet) => <li key={bullet} className="flex gap-3 leading-relaxed text-muted-foreground"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{bullet}</li>)}</ul>}{section.steps && <ol className="mt-7 space-y-6">{section.steps.map((step, stepIndex) => <li key={step.title} className="grid grid-cols-[36px_1fr] gap-4 border-t border-border pt-5"><span className="font-semibold text-accent">{String(stepIndex + 1).padStart(2, "0")}</span><div><h3 className="mb-2 text-xl font-semibold">{step.title}</h3><p className="leading-relaxed text-muted-foreground">{step.description}</p></div></li>)}</ol>}</section></Reveal>)}</div>

          <Reveal><footer className="mt-16 border-t border-border pt-8"><p className="text-sm leading-relaxed text-muted-foreground">Reviewed and published by Qudus Olayiwola for QOA Creative Tech. Last updated <time dateTime={article.updatedAt}>{formattedUpdatedDate}</time>. This guide provides general information; implementation should reflect your platform, data, and business requirements.</p></footer></Reveal>
        </div>
      </article>

      <section className="border-y border-border bg-secondary py-16">
        <div className="container mx-auto max-w-4xl px-4"><Reveal><h2 className="mb-6 text-3xl font-bold">Related QOA services</h2></Reveal><ul className="border-t border-border">{relatedServices.map((service) => service && <li key={service.slug}><Link to={`/services/${service.slug}`} className="group flex items-center justify-between gap-4 border-b border-border py-5"><span><span className="block text-lg font-semibold transition-colors group-hover:text-accent">{service.name}</span><span className="mt-1 block text-sm text-muted-foreground">{service.description}</span></span><ArrowRight className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" /></Link></li>)}</ul><Link to="/resources" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent"><ArrowLeft className="h-4 w-4" /> Back to all resources</Link></div>
      </section>
      <ContentCta title="Need help applying this to your store?" description="We can review your current setup and identify which technical, content, or customer-journey improvements deserve priority." />
    </div>
  );
};

export default Article;
