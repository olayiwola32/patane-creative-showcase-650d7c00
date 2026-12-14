import { ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "@/components/Reveal";
import ContentCta from "@/components/ContentCta";
import { articles } from "@/data/articles";

const Resources = () => (
  <div>
    <section className="bg-primary py-12 text-primary-foreground md:py-16">
      <div className="container mx-auto px-4">
        <nav aria-label="Breadcrumb" className="mb-9 flex items-center gap-2 text-xs text-primary-foreground/65"><Link to="/" className="hover:text-accent">Home</Link><ChevronRight className="h-3.5 w-3.5" /><span aria-current="page" className="text-primary-foreground">Resources</span></nav>
        <Reveal><p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-accent">QOA Creative Tech resources</p><h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">Practical guidance for e-commerce discovery and growth.</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-primary-foreground/80">Clear explanations and actionable frameworks for store development, search visibility, answer engines, generative AI discovery, product pages, and conversion improvement.</p></Reveal>
      </div>
    </section>

    <section className="border-b border-border bg-secondary py-10">
      <div className="container mx-auto max-w-4xl px-4"><Reveal><h2 className="mb-3 text-2xl font-bold">What will you find here?</h2><p className="leading-relaxed text-muted-foreground">Each guide begins with a direct explanation, then breaks the topic into practical decisions and steps. Articles connect to relevant QOA services and genuine project material without promising rankings, sales, or AI citations that cannot be guaranteed.</p></Reveal></div>
    </section>

    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <Reveal><div className="mb-10 flex items-center gap-3"><BookOpen className="h-6 w-6 text-accent" /><h2 className="text-3xl font-bold">Educational guides</h2></div></Reveal>
        <div className="grid gap-x-10 md:grid-cols-2">{articles.map((article, index) => <Reveal key={article.slug} delay={(index % 2) * 0.08}><article className="border-t border-border py-7"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent">{article.category} · {article.readingTime}</p><h3 className="mb-3 max-w-xl text-2xl font-semibold"><Link to={`/resources/${article.slug}`} className="transition-colors hover:text-accent">{article.title}</Link></h3><p className="mb-5 leading-relaxed text-muted-foreground">{article.description}</p><Link to={`/resources/${article.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-accent">Read the guide <ArrowRight className="h-4 w-4" /></Link></article></Reveal>)}</div>
      </div>
    </section>

    <section className="bg-secondary py-14">
      <div className="container mx-auto grid gap-5 px-4 md:grid-cols-[1fr_auto] md:items-center"><Reveal><h2 className="mb-2 text-2xl font-bold">Looking for implementation rather than guidance?</h2><p className="text-muted-foreground">Explore the connected services behind these topics.</p></Reveal><Link to="/services" className="inline-flex items-center gap-2 font-semibold text-accent">Explore our services <ArrowRight className="h-4 w-4" /></Link></div>
    </section>
    <ContentCta title="Have a question about your own store?" description="Tell us which platform you use, what you are seeing, and what you want to improve. We can help identify the right next step." />
  </div>
);

export default Resources;
