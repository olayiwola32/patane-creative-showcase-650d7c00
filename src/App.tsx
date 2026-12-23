import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import CareerServices from "./pages/CareerServices";
import { careerCategory, careerDescription, careerGroups } from "./data/careerServices";
import ServiceDetail from "./pages/ServiceDetail";
import About from "./pages/About";
import Testimonials from "./pages/Testimonials";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import Pricing from "./pages/Pricing";
import Checkout from "./pages/Checkout";
import Resources from "./pages/Resources";
import Article from "./pages/Article";
import NotFound from "./pages/NotFound";
import { getServiceBySlug } from "./data/services";
import { getArticleBySlug } from "./data/articles";

const queryClient = new QueryClient();

const siteUrl = "https://qoacreative.sbs";
const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const personId = `${siteUrl}/about#person`;

interface PageMetadata {
  title: string;
  description: string;
  noindex?: boolean;
  type?: "website" | "article";
}

const pageMetadata: Record<string, PageMetadata> = {
  "/": {
    title: "QOA Creative Tech | E-commerce Growth & Digital Solutions",
    description: "QOA Creative Tech brings together e-commerce development, digital marketing, web design, and technology solutions to help businesses grow online.",
  },
  "/services": {
    title: "E-commerce Services | QOA Creative Tech",
    description: "Explore e-commerce website development, store optimization, SEO, AEO, GEO, email marketing, and digital growth services from QOA Creative Tech.",
  },
  "/about": {
    title: "Qudus Olayiwola | E-commerce Specialist & Executive Resume Writer",
    description: "Meet Qudus Olayiwola, Founder, E-commerce Specialist and Executive Resume Writer at QOA Creative Tech, supporting online businesses and professional career branding.",
  },
  "/portfolio": {
    title: "E-commerce Portfolio & Case Studies | QOA Creative Tech",
    description: "Explore e-commerce store redesigns, optimization projects, marketing work, and product videos from QOA Creative Tech.",
  },
  "/pricing": {
    title: "Service Pricing | QOA Creative Tech",
    description: "Review fixed-price e-commerce services and choose the support that fits your store and technical needs.",
  },
  "/testimonials": {
    title: "Client Testimonials | QOA Creative Tech",
    description: "Read client feedback about e-commerce development, digital marketing, and store growth projects with QOA Creative Tech.",
  },
  "/contact": {
    title: "Contact QOA Creative Tech | Start an E-commerce Project",
    description: "Contact QOA Creative Tech to discuss e-commerce store management, development, SEO, optimization, or digital marketing.",
  },
  "/resources": {
    title: "E-commerce SEO, AEO & Growth Resources | QOA Creative Tech",
    description: "Read practical QOA Creative Tech guides about e-commerce SEO, Answer Engine Optimization, Generative Engine Optimization, product pages, and conversions.",
  },
  "/career-services": {
    title: "Resume, CV & LinkedIn Career Services | QOA Creative Tech",
    description: "Professional resume and CV writing, ATS resume optimization, cover letters, LinkedIn profiles, portfolio websites and job application assistance from QOA Creative Tech.",
  },
  "/checkout": {
    title: "Secure Checkout | QOA Creative Tech",
    description: "Complete your QOA Creative Tech service checkout.",
    noindex: true,
  },
};

const aboutPersonSchema = {
  "@type": "Person",
  "@id": personId,
  name: "Qudus Olayiwola",
  jobTitle: "Founder, Lead E-commerce Specialist and Executive Resume Writer",
  description: "Founder, Lead E-commerce Specialist and Executive Resume Writer at QOA Creative Tech. Over three years of e-commerce experience, alongside resume writing, LinkedIn optimization, and professional branding services.",
  url: `${siteUrl}/about`,
  image: `${siteUrl}/images/qudus-olayiwola-profile.webp`,
  sameAs: ["https://ng.linkedin.com/in/qudus-odunewu"],
  worksFor: { "@id": organizationId },
  knowsAbout: [
    "E-commerce Store Management",
    "Shopify Store Optimization",
    "E-commerce Website Development",
    "Shopify SEO",
    "E-commerce SEO",
    "WooCommerce Website Development",
    "Wix E-commerce",
    "Conversion Rate Optimization",
    "Executive Resume Writing",
    "LinkedIn Profile Optimization",
    "Professional Branding",
  ],
};

const breadcrumbLabels: Record<string, string> = {
  "/services": "Services",
  "/about": "About",
  "/portfolio": "Portfolio",
  "/pricing": "Pricing",
  "/testimonials": "Testimonials",
  "/contact": "Contact",
  "/resources": "Resources",
  "/checkout": "Checkout",
  "/career-services": "Career Services",
};

const RouteMetadata = () => {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const serviceMatch = path.match(/^\/services\/([^/]+)$/);
  const articleMatch = path.match(/^\/resources\/([^/]+)$/);
  const service = serviceMatch ? getServiceBySlug(serviceMatch[1]) : undefined;
  const article = articleMatch ? getArticleBySlug(articleMatch[1]) : undefined;
  const basePage = pageMetadata[path];
  const page: PageMetadata | undefined = service
    ? { title: `${service.name} | QOA Creative Tech`, description: service.description }
    : article
      ? { title: `${article.title} | QOA Creative Tech`, description: article.description, type: "article" }
      : basePage;
  const isKnownRoute = Boolean(page) || (serviceMatch && service) || (articleMatch && article);
  const canonicalUrl = isKnownRoute ? `${siteUrl}${path === "/" ? "/" : path}` : undefined;
  const title = page?.title ?? "Page Not Found | QOA Creative Tech";
  const description = page?.description ?? "The page you requested could not be found.";
  const shouldNoindex = !isKnownRoute || page?.noindex;

  const graph: Array<Record<string, unknown>> = [];

  if (canonicalUrl) {
    const webPageId = `${canonicalUrl}#webpage`;
    graph.push({
      "@type": "WebPage",
      "@id": webPageId,
      url: canonicalUrl,
      name: title,
      description,
      isPartOf: { "@id": websiteId },
      about: { "@id": organizationId },
      inLanguage: "en",
    });

    if (path !== "/") {
      const isService = Boolean(service);
      const isArticle = Boolean(article);
      const sectionPath = isService ? "/services" : isArticle ? "/resources" : path;
      const sectionName = isService ? "Services" : isArticle ? "Resources" : breadcrumbLabels[path] ?? title;
      const items = [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      ];

      if (isService || isArticle) {
        items.push({ "@type": "ListItem", position: 2, name: sectionName, item: `${siteUrl}${sectionPath}` });
        items.push({ "@type": "ListItem", position: 3, name: service?.name ?? article?.title ?? title, item: canonicalUrl });
      } else {
        items.push({ "@type": "ListItem", position: 2, name: sectionName, item: canonicalUrl });
      }

      graph.push({ "@type": "BreadcrumbList", "@id": `${canonicalUrl}#breadcrumb`, itemListElement: items });
    }

    if (service) {
      const serviceId = `${canonicalUrl}#service`;
      graph.push({
        "@type": "Service",
        "@id": serviceId,
        name: service.name,
        description: service.definition,
        serviceType: service.category,
        url: canonicalUrl,
        provider: { "@id": organizationId },
        audience: {
          "@type": "BusinessAudience",
          audienceType: "E-commerce founders, entrepreneurs, online retailers, and established e-commerce brands",
        },
        areaServed: ["United States", "United Kingdom", "Canada", "Europe", "Australia"],
      });
      graph[0].mainEntity = { "@id": serviceId };
    }

    if (path === "/career-services") {
      const serviceId = `${canonicalUrl}#service`;
      graph.push({
        "@type": "Service", "@id": serviceId, name: careerCategory,
        description: careerDescription, url: canonicalUrl,
        provider: { "@id": organizationId },
        hasOfferCatalog: {
          "@type": "OfferCatalog", name: careerCategory,
          itemListElement: careerGroups.map((group) => ({
            "@type": "Offer", itemOffered: { "@type": "Service", name: group.title, description: group.description, url: `${canonicalUrl}#${group.id}` },
          })),
        },
      });
      graph[0].mainEntity = { "@id": serviceId };
    }

    if (article) {
      graph.push(aboutPersonSchema);
      graph.push({
        "@type": "BlogPosting",
        "@id": `${canonicalUrl}#article`,
        headline: article.title,
        description: article.description,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        author: { "@id": personId },
        publisher: { "@id": organizationId },
        mainEntityOfPage: { "@id": webPageId },
        inLanguage: "en",
      });
    }

    if (path === "/about") graph.push(aboutPersonSchema);
  }

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={page?.type ?? "website"} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {shouldNoindex && <meta name="robots" content="noindex, follow" />}
      {graph.length > 0 && <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>}
    </Helmet>
  );
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <RouteMetadata />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/career-services" element={<CareerServices />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/resources/:slug" element={<Article />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
