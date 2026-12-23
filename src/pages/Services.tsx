import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, BarChart3, BookOpen, Clapperboard, Globe, Mail, Palette, Search, ShoppingCart, TrendingUp, Wrench } from "lucide-react";
import Reveal from "@/components/Reveal";
import { careerCategory, careerDescription, careerServiceImage } from "@/data/careerServices";
import bookMarketingImage from "@/assets/book-marketing.jpg";
import aiProductVideoImage from "@/assets/ai-product-video.jpg";
import serviceShopifyImage from "@/assets/service-shopify.jpg";
import serviceWixImage from "@/assets/service-wix.jpg";
import serviceRebrandImage from "@/assets/service-rebrand.jpg";
import serviceSeoImage from "@/assets/service-seo.jpg";
import serviceEmailImage from "@/assets/service-email.jpg";
import serviceSocialImage from "@/assets/service-social.jpg";
import serviceGoogleAdsImage from "@/assets/service-google-ads.jpg";
import serviceTechnicalImage from "@/assets/service-technical.jpg";

const services = [
  { icon: ShoppingCart, title: "Shopify Store Development", href: "/services/shopify-website-development", description: "Complete Shopify store setup, customization, and optimization. We create conversion-focused stores that represent your brand.", image: serviceShopifyImage, imageAlt: "A designer building a polished clothing storefront on a laptop", features: ["Custom theme development", "Store migration & setup", "App integration & optimization", "Mobile-responsive design"] },
  { icon: Globe, title: "Wix Solutions", href: "/services/wix-website-development", description: "Professional Wix website development tailored to your e-commerce needs—beautiful, functional, and easy to manage.", image: serviceWixImage, imageAlt: "A desktop monitor showing an elegant website homepage being designed", features: ["Custom Wix design", "E-commerce functionality", "SEO optimization", "Content management training"] },
  { icon: ShoppingCart, title: "WooCommerce Development", href: "/services/woocommerce-website-development", description: "WordPress and WooCommerce stores with clear catalog structure, carefully selected extensions, and maintainable technical foundations.", image: serviceShopifyImage, imageAlt: "A polished e-commerce storefront being developed for an online catalog", features: ["Store & catalog setup", "Theme implementation", "Plugin integration", "Technical maintenance"] },
  { icon: Palette, title: "Store Rebrand & Revamp", href: "/services/shopify-store-redesign", description: "Transform your existing store with a fresh, modern look while improving the customer experience.", image: serviceRebrandImage, imageAlt: "A brand designer comparing an outdated layout with a fresh modern redesign", features: ["Brand strategy & identity", "UI/UX redesign", "Performance optimization", "A/B testing implementation"] },
  { icon: TrendingUp, title: "Conversion Rate Optimization", href: "/services/ecommerce-conversion-optimization", description: "Evidence-led improvements to product understanding, navigation, trust, mobile usability, and important customer journeys.", image: serviceRebrandImage, imageAlt: "An improved online store layout designed to reduce customer friction", features: ["Customer-journey review", "Product-page optimization", "Mobile usability", "Measurement planning"] },
  { icon: Search, title: "Advanced SEO", href: "/services/ecommerce-seo-services", description: "Practical SEO strategies to improve organic visibility and bring qualified visitors to your store.", image: serviceSeoImage, imageAlt: "An SEO analytics dashboard with rising search ranking graphs", features: ["Technical SEO audit", "Keyword research & strategy", "On-page optimization", "Link building campaigns"] },
  { icon: Wrench, title: "Technical SEO", href: "/services/technical-seo", description: "Technical reviews and fixes for crawling, indexing, canonicals, architecture, structured data, rendering, and performance.", image: serviceTechnicalImage, imageAlt: "A technical specialist reviewing website code and search infrastructure", features: ["Crawl & index review", "Canonicals & sitemaps", "Structured data", "Rendering & performance"] },
  { icon: Search, title: "Product SEO", href: "/services/product-seo", description: "Specific, useful product pages with clear metadata, buying information, genuine questions, and accurate structured data.", image: serviceSeoImage, imageAlt: "Product search visibility and optimization charts for an online catalog", features: ["Product copy & metadata", "Customer questions", "Product schema", "Collection internal links"] },
  { icon: Search, title: "AEO, GEO & AI Search", href: "/services/aeo-geo-ai-search-visibility", description: "Answer-first content, consistent brand entities, practical evidence, and machine-readable signals for AI discovery.", image: serviceSeoImage, imageAlt: "Search and answer visibility insights for an e-commerce brand", features: ["Answer Engine Optimization", "Generative Engine Optimization", "Entity & schema clarity", "AI crawler accessibility"] },
  { icon: Mail, title: "Email Marketing & Klaviyo", href: "/services/klaviyo-email-marketing", description: "Campaigns and automated flows that nurture customers and support repeat purchases.", image: serviceEmailImage, imageAlt: "A designed promotional email shown on a phone beside campaign performance charts", features: ["Klaviyo setup & integration", "Automated email flows", "Segmentation strategies", "Campaign design & copywriting"] },
  { icon: TrendingUp, title: "Social Media Marketing", description: "Engaging social campaigns that build brand awareness and support conversions across major platforms.", image: serviceSocialImage, imageAlt: "A smartphone scrolling a styled social media feed beside a content plan", features: ["Content strategy & creation", "Paid social advertising", "Community management", "Influencer partnerships"] },
  { icon: BarChart3, title: "Google Ads Management", description: "Data-informed Google Ads campaigns with strategy, execution, and performance tracking.", image: serviceGoogleAdsImage, imageAlt: "A specialist reviewing a Google Ads campaign performance dashboard", features: ["Campaign strategy & setup", "Keyword research & bidding", "Ad copy optimization", "Performance tracking & reporting"] },
  { icon: Clapperboard, title: "Product & Promotional AI Videos", description: "Scroll-stopping product and promotional videos created with AI—perfect for ads, social media, and product pages.", image: aiProductVideoImage, imageAlt: "A studio camera filming a product on a golden podium for a promotional video", features: ["AI-generated product videos", "Promotional & ad creatives", "Social-ready video formats", "Product showcases & demos"] },
  { icon: BookOpen, title: "Book Marketing", description: "Marketing that puts your book in front of real readers—launch campaigns, audience building, and author promotion.", image: bookMarketingImage, imageAlt: "An open book beside a phone and laptop showing marketing campaign results", features: ["Book launch campaigns", "Reader audience building", "Social & email promotion", "Author brand support"] },
  { icon: Wrench, title: "Backend & Technical Fixes", description: "Hands-on support to resolve issues, improve performance, and help your store run smoothly.", image: serviceTechnicalImage, imageAlt: "A developer's screen showing website code and a security fix in a terminal", features: ["Bug fixes & troubleshooting", "Speed optimization", "Security enhancements", "Third-party integrations"] },
  { icon: BriefcaseBusiness, title: careerCategory, href: "/career-services", description: careerDescription, image: careerServiceImage, imageAlt: "A professional reviewing her career documents and portfolio in a modern office", features: ["Professional Resume & CV Services", "Cover Letter Writing", "LinkedIn Profile Optimization", "Personal Portfolio Websites", "Job Search & Application Assistance", "Career Branding & Positioning"] },
];

const platforms = ["Shopify", "WooCommerce", "Wix", "BigCommerce", "Squarespace Commerce", "Adobe Commerce"];

const Services = () => (
  <div>
    <section className="bg-primary py-16 text-primary-foreground md:py-20">
      <div className="container mx-auto px-4">
        <Reveal><p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-accent">Our capabilities</p><h1 className="mb-5 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">Thoughtful digital work, connected to your growth.</h1><p className="max-w-2xl text-lg leading-relaxed text-primary-foreground/80">From store development to performance marketing, video, book promotion, and technical support—bring the right skills together for your next step.</p></Reveal>
      </div>
    </section>
    <section className="overflow-hidden border-b border-border bg-secondary py-8">
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-secondary to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-secondary to-transparent" />
        <div className="flex w-max animate-marquee items-center gap-10">
          {[...platforms, ...platforms].map((platform, index) => (
            <span key={`${platform}-${index}`} aria-hidden={index >= platforms.length ? true : undefined} className="flex items-center gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {platform}
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
    <section className="py-16 md:py-24"><div className="container mx-auto px-4"><div className="mb-11 max-w-2xl"><Reveal><p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent">What we can do together</p><h2 className="text-3xl font-bold md:text-4xl">Expertise for the details and the bigger picture.</h2></Reveal></div><div className="grid gap-x-10 md:grid-cols-2">
      {services.map((service, index) => (
        <Reveal key={service.title} delay={(index % 2) * 0.08}>
          <article className="group grid grid-cols-[42px_1fr] gap-4 border-t border-border py-7 transition-colors hover:border-accent">
            <span className="pt-1 text-sm font-semibold text-accent">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <div className="mb-5 overflow-hidden rounded-md">
                <img src={service.image} alt={service.imageAlt} loading="lazy" width={1536} height={672} className="aspect-[16/7] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </div>
              <div className="mb-3 flex items-center gap-3"><service.icon className="h-5 w-5 text-accent" /><h3 className="text-xl font-semibold">{service.href ? <Link to={service.href} className="transition-colors hover:text-accent">{service.title}</Link> : service.title}</h3></div>
              <p className="mb-4 leading-relaxed text-muted-foreground">{service.description}</p>
              <ul className="grid gap-2 sm:grid-cols-2">{service.features.map((feature) => <li key={feature} className="flex gap-2 text-sm text-muted-foreground"><span className="text-accent">—</span>{feature}</li>)}</ul>
              {service.href && <Link to={service.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">Explore this service <ArrowRight className="h-4 w-4" /></Link>}
            </div>
          </article>
        </Reveal>
      ))}
    </div></div></section>
    <section className="bg-secondary py-16 md:py-24"><div className="container mx-auto px-4"><div className="mb-10 max-w-2xl"><Reveal><p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent">How we work</p><h2 className="text-3xl font-bold md:text-4xl">A clear, collaborative process.</h2><p className="mt-4 leading-relaxed text-muted-foreground">Stay aligned from the first conversation through launch and ongoing improvement.</p></Reveal></div><div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-5">{[
      { step: "01", title: "Discover", description: "We learn about your business, audience, and goals." },
      { step: "02", title: "Strategize", description: "We shape the scope, priorities, and success measures together." },
      { step: "03", title: "Implement", description: "We put the agreed work into action and keep you informed." },
      { step: "04", title: "Optimize", description: "We review performance and make considered improvements." },
      { step: "05", title: "Grow", description: "We help you build on progress with continuing support." },
    ].map((phase, index) => <Reveal key={phase.step} delay={index * 0.09}><div className="border-l border-border py-4 pl-5 pr-5"><span className="mb-4 block text-sm font-semibold text-accent">{phase.step}</span><h3 className="mb-2 text-lg font-semibold">{phase.title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{phase.description}</p></div></Reveal>)}</div></div></section>
    <section className="py-16 md:py-24"><div className="container mx-auto flex flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between"><Reveal from="left"><h2 className="mb-2 text-3xl font-bold">Have a project in mind?</h2><p className="text-muted-foreground">Let’s talk about the right scope for your business.</p></Reveal><Reveal from="right"><Button asChild variant="hero" size="lg"><Link to="/contact">Request a Consultation <ArrowRight /></Link></Button></Reveal></div></section>
  </div>
);

export default Services;
