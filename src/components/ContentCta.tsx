import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";

interface ContentCtaProps {
  title?: string;
  description?: string;
}

const ContentCta = ({
  title = "Ready to discuss your next step?",
  description = "Tell us what you are building or trying to improve. We can help identify a practical scope for your business.",
}: ContentCtaProps) => (
  <section className="bg-primary py-16 text-primary-foreground md:py-20">
    <div className="container mx-auto grid gap-7 px-4 md:grid-cols-[1fr_auto] md:items-center">
      <Reveal from="left">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent">Work with QOA Creative Tech</p>
        <h2 className="mb-3 max-w-2xl text-3xl font-bold">{title}</h2>
        <p className="max-w-2xl leading-relaxed text-primary-foreground/75">{description}</p>
      </Reveal>
      <Reveal from="right">
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="hero" size="lg"><Link to="/contact">Start a Project <ArrowRight /></Link></Button>
          <Button asChild variant="outline" size="lg" className="border-primary-foreground/40 bg-primary-foreground/5 text-primary-foreground hover:bg-primary-foreground hover:text-primary"><Link to="/portfolio">View Our Work</Link></Button>
        </div>
      </Reveal>
    </div>
  </section>
);

export default ContentCta;
