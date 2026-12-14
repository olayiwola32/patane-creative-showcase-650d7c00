export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceDetail {
  slug: string;
  name: string;
  category: string;
  description: string;
  definition: string;
  audience: string;
  problems: string[];
  deliverables: string[];
  process: ServiceProcessStep[];
  benefits: string[];
  faqs: ServiceFaq[];
  relatedServices: string[];
  relatedArticles: string[];
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "shopify-website-development",
    name: "Shopify Website Development",
    category: "E-commerce website development",
    description: "Custom Shopify store design, development, migration, app integration, and mobile optimization for e-commerce brands.",
    definition: "Shopify website development is the planning, design, configuration, and technical implementation of a Shopify store around your products, customers, and business operations. QOA Creative Tech builds storefronts that are straightforward to manage and designed around clear shopping journeys.",
    audience: "This service is for founders launching a new Shopify store, retailers moving from another platform, and established brands that need custom theme work or a more dependable technical foundation.",
    problems: [
      "A generic theme does not reflect the brand or support the intended customer journey.",
      "Product, collection, navigation, and checkout settings are difficult to configure correctly.",
      "Apps, integrations, or an upcoming migration create technical complexity.",
      "The storefront does not work consistently across mobile and desktop devices.",
    ],
    deliverables: [
      "Store architecture, collection structure, and navigation planning",
      "Shopify theme setup and custom design implementation",
      "Product, collection, payment, shipping, and essential store configuration",
      "App evaluation, installation, integration, and cleanup",
      "Responsive testing across key screen sizes",
      "Platform migration support and launch checks",
    ],
    process: [
      { title: "Discover the store requirements", description: "We review your products, audience, brand assets, current platform, and operational needs before defining the build scope." },
      { title: "Structure the shopping experience", description: "We plan collections, navigation, page templates, and the route from product discovery to purchase." },
      { title: "Build and integrate", description: "We implement the theme, configure the store, add agreed integrations, and populate the required content." },
      { title: "Test and launch", description: "We check responsiveness, links, important customer journeys, and store settings before the agreed launch." },
    ],
    benefits: [
      "A storefront shaped around your brand rather than a one-size-fits-all template",
      "Clearer product discovery and a more consistent mobile shopping experience",
      "A manageable Shopify setup with only the integrations your workflow needs",
      "A technical foundation that can support future SEO and conversion improvements",
    ],
    faqs: [
      { question: "What does Shopify website development include?", answer: "The agreed scope can include store planning, theme customization, product and collection setup, app integrations, responsive implementation, migration support, and launch checks. Your proposal identifies the exact deliverables before work begins." },
      { question: "Can you redesign an existing Shopify store instead of building a new one?", answer: "Yes. Existing stores can be improved through a focused redesign without automatically starting again. We first review the current theme, content, apps, and customer journey to identify what should be retained or changed." },
      { question: "Can you move my store from Wix or WooCommerce to Shopify?", answer: "Migration support can be included after reviewing the current catalog, content, customer data, integrations, and URL structure. The migration plan should also account for redirects and search visibility where relevant." },
      { question: "Will my Shopify store work on mobile devices?", answer: "Responsive implementation and testing are part of the development process. We review important templates and customer journeys at mobile, tablet, and desktop sizes." },
      { question: "How much does Shopify development cost?", answer: "Cost depends on catalog size, design requirements, migrations, custom functionality, and integrations. QOA Creative Tech scopes these factors with you rather than presenting an unsupported fixed price for every build." },
    ],
    relatedServices: ["shopify-store-redesign", "ecommerce-conversion-optimization", "ecommerce-seo-services"],
    relatedArticles: ["shopify-traffic-no-sales", "product-page-optimization-search-ai"],
  },
  {
    slug: "shopify-store-redesign",
    name: "Shopify Store Redesign",
    category: "E-commerce website redesign and optimization",
    description: "Shopify redesigns that improve brand presentation, navigation, mobile usability, performance, and conversion-focused customer journeys.",
    definition: "A Shopify store redesign improves the appearance, structure, and usability of an existing store while preserving the products, content, and functionality that still serve the business. QOA Creative Tech connects visual refinement with practical UX, performance, and conversion improvements.",
    audience: "This service is for Shopify merchants whose store feels dated, inconsistent, difficult to navigate, or poorly aligned with the brand they have become.",
    problems: [
      "The visual identity no longer matches the quality or positioning of the products.",
      "Visitors struggle to find collections, product information, or important trust signals.",
      "The mobile experience is crowded, slow, or difficult to use.",
      "Previous changes have created inconsistent templates and fragmented branding.",
    ],
    deliverables: [
      "Current-store UX, content, brand, and technical review",
      "Refined page layouts, typography, imagery, and visual hierarchy",
      "Collection, navigation, product-page, and mobile experience improvements",
      "Performance-focused cleanup of agreed theme elements",
      "Redirects and SEO considerations for changed URLs",
      "Post-implementation checks across important customer journeys",
    ],
    process: [
      { title: "Audit before changing", description: "We identify the store elements that help customers, the issues that create friction, and the assets worth preserving." },
      { title: "Define the redesign priorities", description: "We agree on the pages, brand direction, usability issues, and technical constraints that matter most." },
      { title: "Implement the new experience", description: "We apply the approved design and structural improvements while keeping the existing business requirements in view." },
      { title: "Review real customer paths", description: "We test navigation, product discovery, content readability, and purchase-related actions across screen sizes." },
    ],
    benefits: [
      "A more coherent and credible brand presentation",
      "Less friction between landing on the store and understanding its products",
      "Improved consistency across home, collection, product, and supporting pages",
      "A redesign grounded in customer needs rather than visual trends alone",
    ],
    faqs: [
      { question: "Does a Shopify redesign mean losing my existing products and content?", answer: "Not necessarily. A redesign can retain your catalog, valuable content, and effective functionality. The initial review determines what should be preserved, improved, consolidated, or removed." },
      { question: "Can a redesign improve conversion rate?", answer: "A redesign can address friction in navigation, product understanding, mobile usability, and trust. It does not guarantee a particular conversion rate; results depend on traffic quality, products, pricing, and many other factors." },
      { question: "Will the redesign affect SEO?", answer: "It can affect SEO positively or negatively. Content, internal links, metadata, headings, performance, and URL changes should be reviewed deliberately, with redirects used when indexed URLs change." },
      { question: "Can you keep my current Shopify theme?", answer: "Often, yes. The decision depends on the theme's condition, flexibility, performance, and compatibility with the required changes. We assess this before recommending customization or replacement." },
    ],
    relatedServices: ["shopify-website-development", "ecommerce-conversion-optimization", "technical-seo"],
    relatedArticles: ["shopify-traffic-no-sales", "product-page-optimization-search-ai"],
  },
  {
    slug: "ecommerce-seo-services",
    name: "E-commerce SEO Services",
    category: "Search engine optimization",
    description: "E-commerce SEO covering technical health, keyword strategy, category and product optimization, internal links, and authority development.",
    definition: "E-commerce SEO is the process of making an online store easier for search engines to crawl and understand, and more useful to people searching for its products or categories. QOA Creative Tech connects technical health, search intent, on-page content, internal linking, and authority development.",
    audience: "This service is for online retailers that want stronger organic discovery, have important pages that are not being understood or indexed, or rely too heavily on paid traffic.",
    problems: [
      "Product and category pages do not match the language potential customers use.",
      "Technical issues prevent important pages from being crawled, rendered, or indexed correctly.",
      "Thin or duplicated copy gives search engines and shoppers too little useful information.",
      "Collections, products, educational content, and related services are poorly connected.",
    ],
    deliverables: [
      "Technical and on-page SEO review with prioritized findings",
      "Keyword and search-intent research for relevant pages",
      "Category, product, metadata, heading, and image optimization",
      "Internal-link and content-cluster recommendations",
      "Indexing, canonical, sitemap, and structured-data checks",
      "Off-page authority opportunities appropriate to the agreed scope",
    ],
    process: [
      { title: "Establish the baseline", description: "We review the store, available search data, important landing pages, and the commercial priorities behind the work." },
      { title: "Prioritize technical and content gaps", description: "Findings are organized by likely impact, implementation effort, and dependencies rather than treated as an undifferentiated checklist." },
      { title: "Implement and connect", description: "We optimize agreed pages and strengthen links between products, categories, resources, and related topics." },
      { title: "Measure and refine", description: "Where analytics and Search Console access are available, we use real queries, indexing, engagement, and enquiries to guide the next priorities." },
    ],
    benefits: [
      "Clearer relevance between search queries and the pages intended to serve them",
      "Fewer technical barriers to crawling, understanding, and indexing important content",
      "More useful category and product experiences for organic visitors",
      "A connected content structure that supports long-term topical authority",
    ],
    faqs: [
      { question: "What are e-commerce SEO services?", answer: "They combine technical SEO, keyword research, category and product-page optimization, internal linking, content development, and authority work. The right mix depends on the store's platform, catalog, current visibility, and business goals." },
      { question: "How is e-commerce SEO different from general SEO?", answer: "E-commerce SEO must handle large catalogs, faceted navigation, product variants, collection pages, structured product information, stock changes, and commercial search intent alongside standard technical and content requirements." },
      { question: "How long does e-commerce SEO take?", answer: "Technical corrections can be implemented quickly, but search engines need time to recrawl and reassess pages. No responsible provider can guarantee a ranking or a fixed timeline for organic growth." },
      { question: "Do you guarantee first-page rankings?", answer: "No. QOA Creative Tech does not promise rankings it cannot control. The work focuses on sound implementation, useful content, and measurement through available search and business data." },
    ],
    relatedServices: ["technical-seo", "product-seo", "aeo-geo-ai-search-visibility"],
    relatedArticles: ["product-page-optimization-search-ai", "what-is-answer-engine-optimization"],
  },
  {
    slug: "technical-seo",
    name: "Technical SEO",
    category: "Technical search optimization",
    description: "Technical SEO audits and fixes for crawling, indexing, canonicals, structured data, site architecture, rendering, and performance.",
    definition: "Technical SEO improves the infrastructure that helps search engines access, render, interpret, and index a website. For e-commerce stores, it also addresses catalog-specific challenges such as variants, filters, duplicate URLs, product schema, and large image assets.",
    audience: "This service is for store owners with unexplained indexing gaps, duplicate-page signals, difficult site architecture, structured-data errors, or technical changes that may affect organic visibility.",
    problems: [
      "Important pages return errors, accidental noindex directives, or conflicting canonicals.",
      "Filters, variants, parameters, or duplicated content create competing URLs.",
      "XML sitemaps and robots rules do not reflect the pages the business wants discovered.",
      "Heavy assets, JavaScript behavior, or weak templates make pages difficult to use or interpret.",
    ],
    deliverables: [
      "Crawl, indexability, status-code, and canonical review",
      "Robots.txt, XML sitemap, redirect, and URL-structure checks",
      "Heading, metadata, semantic HTML, and internal-link analysis",
      "Structured-data implementation or correction for visible content",
      "Image, script, and front-end performance recommendations",
      "A prioritized implementation record and verification of completed fixes",
    ],
    process: [
      { title: "Crawl and inspect", description: "We inspect representative templates, public URLs, crawl rules, metadata, internal links, and available search diagnostics." },
      { title: "Separate causes from symptoms", description: "We identify the underlying template, routing, content, or server behavior rather than fixing isolated examples one by one." },
      { title: "Implement the corrections", description: "Agreed fixes are applied within the existing platform and deployment constraints, with checkout and private areas kept out of public indexing." },
      { title: "Verify the result", description: "We revisit affected URLs, inspect rendered metadata and schema, and document anything that still requires external account access." },
    ],
    benefits: [
      "A clearer distinction between public, indexable content and private or transactional pages",
      "More consistent canonical, crawling, and sitemap signals",
      "Structured information that accurately represents visible business and page content",
      "A prioritized technical roadmap rather than an unexplained audit score",
    ],
    faqs: [
      { question: "What does a technical SEO audit check?", answer: "It checks crawling, indexing, status codes, canonicals, redirects, robots rules, sitemaps, internal links, structured data, semantic markup, rendering, and performance-related implementation issues." },
      { question: "Can technical SEO guarantee that Google will index every page?", answer: "No. Correct technical signals remove avoidable barriers, but search engines choose what to crawl and index. Search Console or the relevant webmaster account is needed to inspect the actual indexing response." },
      { question: "Is site speed part of technical SEO?", answer: "Yes, but speed work should be based on measured bottlenecks. Image delivery, scripts, fonts, third-party apps, and server behavior can all matter; a single lab score does not describe every visitor's experience." },
      { question: "Can you work on Shopify, Wix, and WooCommerce?", answer: "QOA Creative Tech supports these platforms, but each exposes different technical controls. The audit distinguishes changes that can be implemented directly from platform limitations or hosting-level tasks." },
    ],
    relatedServices: ["ecommerce-seo-services", "product-seo", "aeo-geo-ai-search-visibility"],
    relatedArticles: ["product-page-optimization-search-ai", "what-is-generative-engine-optimization"],
  },
  {
    slug: "product-seo",
    name: "Product SEO",
    category: "E-commerce on-page optimization",
    description: "Product-page SEO for search intent, titles, descriptions, images, structured data, internal links, and shopper questions.",
    definition: "Product SEO improves a product page so that search engines can interpret the item and shoppers can evaluate it with confidence. It combines accurate product information, search-intent alignment, useful media, structured data, and connections to relevant collections and guidance.",
    audience: "This service is for e-commerce teams with thin supplier descriptions, inconsistent product templates, weak organic product discovery, or product pages that attract visitors without answering key buying questions.",
    problems: [
      "Manufacturer copy is duplicated and does not distinguish the store or help the shopper.",
      "Titles, headings, descriptions, and metadata do not reflect relevant product searches.",
      "Important specifications, delivery details, variants, or FAQs are hard to find.",
      "Product structured data is missing, invalid, or inconsistent with visible content.",
    ],
    deliverables: [
      "Product-template and search-intent assessment",
      "Unique product titles, descriptions, and metadata recommendations",
      "Image alt text, media context, and specification improvements",
      "Visible question-and-answer content based on genuine customer concerns",
      "Product schema validation against the information shown on the page",
      "Collection, related-product, and educational internal-link improvements",
    ],
    process: [
      { title: "Review representative products", description: "We examine different product types, variants, customer questions, current copy, and available search evidence." },
      { title: "Create a useful page structure", description: "We prioritize the details shoppers need first, then organize specifications, media, delivery information, and related guidance." },
      { title: "Optimize content and markup", description: "We improve agreed copy and metadata, then align structured data with the visible product information." },
      { title: "Check the whole template", description: "Reusable improvements are documented so the catalog can remain consistent beyond a handful of edited products." },
    ],
    benefits: [
      "More informative product pages that support both discovery and buying decisions",
      "Less dependence on duplicated supplier copy",
      "Clearer connections among products, collections, and helpful resources",
      "Structured data that reflects real visible content rather than unsupported claims",
    ],
    faqs: [
      { question: "What is product SEO?", answer: "Product SEO is the optimization of product-page content, metadata, media, structured data, and internal links so search engines and shoppers can understand the product and its relevance." },
      { question: "Should every product description be unique?", answer: "Unique, useful descriptions are preferable where they add genuine product detail or buying guidance. Accurate specifications can remain consistent; duplication becomes a missed opportunity when every page offers no distinct value." },
      { question: "Do product FAQs improve SEO?", answer: "Useful FAQs can answer real objections and make a page more complete, but they should not be added as keyword filler. Visible questions must be relevant to the specific product or category." },
      { question: "Does product schema guarantee rich results?", answer: "No. Valid markup can help search engines understand supported information, but rich-result display is never guaranteed. Prices, availability, reviews, and ratings must be genuine and visible on the page." },
    ],
    relatedServices: ["ecommerce-seo-services", "technical-seo", "ecommerce-conversion-optimization"],
    relatedArticles: ["product-page-optimization-search-ai", "what-is-answer-engine-optimization"],
  },
  {
    slug: "aeo-geo-ai-search-visibility",
    name: "AEO, GEO & AI Search Visibility",
    category: "Answer and generative engine optimization",
    description: "Answer Engine Optimization and Generative Engine Optimization for clearer entities, direct answers, evidence, and AI-search crawlability.",
    definition: "Answer Engine Optimization (AEO) structures useful information so search and answer systems can extract direct, accurate responses. Generative Engine Optimization (GEO) improves the clarity, context, attribution, and supporting evidence that help generative systems understand a brand and its expertise. Both build on sound technical SEO and useful content.",
    audience: "This service is for e-commerce brands whose expertise, products, or business identity are difficult for search and AI systems to interpret, or whose content does not directly answer customer questions.",
    problems: [
      "The brand name, services, audience, and entity relationships are inconsistent across pages.",
      "Important answers are buried in promotional copy instead of stated clearly.",
      "Service pages lack practical detail, evidence, authorship, or contextual links.",
      "AI discovery crawlers, metadata, structured data, or machine-readable resources are incomplete.",
    ],
    deliverables: [
      "Brand-entity and existing-content assessment",
      "Answer-first service and resource content improvements",
      "Organization, WebPage, Service, Breadcrumb, and Article schema where supported",
      "Question-based sections derived from genuine customer needs",
      "Contextual internal links across related services and educational resources",
      "AI crawler rules and optional llms.txt/llms-full.txt implementation",
    ],
    process: [
      { title: "Clarify the entity", description: "We reconcile the public business name, website, services, platforms, audience, contact details, and genuine expertise." },
      { title: "Map questions to pages", description: "Each important question is assigned to the page best equipped to answer it, reducing repetition and competing search intent." },
      { title: "Improve answers and evidence", description: "We write concise definitions, add practical explanations, connect real project evidence, and make authorship and dates visible where relevant." },
      { title: "Validate machine interpretation", description: "We check crawl access, metadata, canonicals, JSON-LD, sitemap coverage, and any machine-readable files without claiming guaranteed citations." },
    ],
    benefits: [
      "Clearer brand and service meaning for people, search engines, and AI assistants",
      "Concise answers supported by deeper, useful explanations",
      "Stronger topical relationships between services, resources, and real project evidence",
      "Transparent measurement boundaries: implementation can be verified, indexing and citations cannot be guaranteed",
    ],
    faqs: [
      { question: "What is Answer Engine Optimization?", answer: "AEO is the practice of organizing accurate content so answer engines can identify a direct response and its context. It uses clear headings, concise definitions, useful supporting detail, and accessible technical signals." },
      { question: "What is Generative Engine Optimization?", answer: "GEO improves the clarity, credibility, context, and attribution of information used by generative systems. It emphasizes original explanations and evidence rather than keyword repetition or hidden machine-only content." },
      { question: "Does llms.txt guarantee visibility in ChatGPT or other AI tools?", answer: "No. llms.txt is a proposed machine-readable index, not a universal indexing standard. It can provide a concise guide to public content, but no file can guarantee crawling, indexing, mentions, or citations." },
      { question: "Should every FAQ have FAQPage schema?", answer: "Not automatically. Visible FAQs can help users without FAQPage markup. Structured data should match the page and current search-engine guidance; it is not a shortcut to enhanced visibility." },
      { question: "How is AI-search performance measured?", answer: "Available evidence can include referrals from AI platforms, branded search impressions, landing-page engagement, qualified enquiries, and manual checks of answers. These signals require correctly configured analytics and should not be inferred from schema alone." },
    ],
    relatedServices: ["ecommerce-seo-services", "technical-seo", "product-seo"],
    relatedArticles: ["what-is-answer-engine-optimization", "what-is-generative-engine-optimization"],
  },
  {
    slug: "klaviyo-email-marketing",
    name: "Klaviyo Email Marketing & Automation",
    category: "E-commerce retention marketing",
    description: "Klaviyo setup, segmentation, automated flows, campaigns, and e-commerce integrations for relevant customer communication.",
    definition: "Klaviyo email marketing uses customer and store data to send relevant campaigns and automated messages across the customer lifecycle. QOA Creative Tech supports setup, segmentation, flow implementation, campaign design, and copy so email activity connects to the rest of the store experience.",
    audience: "This service is for e-commerce brands starting with Klaviyo, replacing an underused setup, or seeking more consistent welcome, abandonment, post-purchase, and promotional communication.",
    problems: [
      "Klaviyo is installed but store events, consent, lists, or integrations are not configured reliably.",
      "Every subscriber receives the same message regardless of intent or purchase history.",
      "Essential automated journeys are missing, overlapping, or inconsistent with the brand.",
      "Campaigns are designed without a clear audience, purpose, or measurable next action.",
    ],
    deliverables: [
      "Klaviyo and e-commerce platform integration review",
      "List, consent, profile, and segmentation organization",
      "Agreed welcome, browse/cart abandonment, post-purchase, or win-back flows",
      "Campaign templates, design, copy, and scheduling support",
      "Deliverability and tracking checks within available account access",
      "Documentation of active flows, audiences, and optimization priorities",
    ],
    process: [
      { title: "Review the customer lifecycle", description: "We map the store's customer journey, existing communication, available data, and the gaps worth addressing first." },
      { title: "Organize data and audiences", description: "We check integrations and create segments based on meaningful behavior or relationship differences, not arbitrary list growth." },
      { title: "Build flows and campaigns", description: "We implement agreed messages with coherent timing, brand presentation, copy, and clear next steps." },
      { title: "Test and improve", description: "We test triggers, suppression, rendering, and links, then use available engagement and store data to guide refinements." },
    ],
    benefits: [
      "More relevant communication based on customer context",
      "Automated journeys that support important moments without manually sending every message",
      "Consistent branding and links between email and storefront experiences",
      "A documented setup that is easier to maintain and assess",
    ],
    faqs: [
      { question: "What is Klaviyo email automation?", answer: "Klaviyo automation sends messages when defined customer events or conditions occur, such as joining a list, abandoning a cart, or completing a purchase. Each flow needs deliberate triggers, filters, timing, and suppression." },
      { question: "Which Klaviyo flows should an e-commerce store start with?", answer: "Common starting points are welcome, cart or checkout abandonment, post-purchase, and win-back journeys. The correct priorities depend on the store's products, buying cycle, consent practices, and existing communication." },
      { question: "Can you design and write the emails too?", answer: "Yes. The agreed scope can include campaign design, copywriting, segmentation, and automated-flow implementation alongside technical setup." },
      { question: "Does email automation guarantee more repeat purchases?", answer: "No. Relevant automation can support retention, but outcomes also depend on the product, customer experience, offer, list quality, and deliverability. Results should be assessed using real account and store data." },
    ],
    relatedServices: ["ecommerce-conversion-optimization", "shopify-website-development", "ecommerce-seo-services"],
    relatedArticles: ["shopify-traffic-no-sales", "product-page-optimization-search-ai"],
  },
  {
    slug: "ecommerce-conversion-optimization",
    name: "E-commerce Conversion Rate Optimization",
    category: "E-commerce growth optimization",
    description: "Conversion optimization for e-commerce navigation, product pages, forms, mobile usability, trust, and customer-journey friction.",
    definition: "E-commerce conversion rate optimization (CRO) identifies why visitors hesitate or leave, then improves the pages and journeys involved. QOA Creative Tech examines usability, product understanding, trust, performance, and measurement before recommending changes.",
    audience: "This service is for stores receiving relevant traffic but seeing weak product engagement, abandoned carts, incomplete enquiries, or avoidable friction on important devices and pages.",
    problems: [
      "Visitors arrive but cannot quickly understand the product, offer, delivery terms, or next step.",
      "Navigation, filters, forms, or mobile layouts create unnecessary effort.",
      "Trust information is missing or appears too late in the customer journey.",
      "Changes are based on opinion rather than observed behavior and reliable measurement.",
    ],
    deliverables: [
      "Customer-journey and key-template friction review",
      "Navigation, product content, CTA, form, and mobile usability recommendations",
      "Trust, delivery, returns, and supporting-content placement improvements",
      "Measurement plan for available analytics and conversion events",
      "Prioritized implementation or experiment roadmap",
      "Post-change review using comparable, available evidence",
    ],
    process: [
      { title: "Define the action that matters", description: "We identify the meaningful purchase, enquiry, or engagement action and avoid treating every click as equal success." },
      { title: "Locate friction", description: "We inspect important journeys and use any available analytics, behavior evidence, and customer feedback to form hypotheses." },
      { title: "Prioritize and implement", description: "Recommendations are ranked by evidence, customer impact, and effort, then implemented in a controlled scope." },
      { title: "Compare and learn", description: "Where enough reliable data exists, we compare performance and document limitations rather than declaring every change a win." },
    ],
    benefits: [
      "A clearer path from initial interest to an informed purchase or enquiry",
      "Less avoidable friction on mobile and other important browsing contexts",
      "Better alignment between product information, trust, and calls to action",
      "A repeatable improvement process grounded in evidence rather than cosmetic changes",
    ],
    faqs: [
      { question: "What is e-commerce conversion rate optimization?", answer: "CRO is the structured improvement of customer journeys to increase the proportion of visitors who complete a meaningful action. It can involve content, usability, performance, trust, and measurement." },
      { question: "Why does my Shopify store get traffic but no sales?", answer: "Possible causes include poorly matched traffic, unclear product value, pricing or delivery concerns, weak mobile usability, missing trust information, or technical friction. The cause must be investigated rather than assumed." },
      { question: "Do you need analytics access for CRO?", answer: "Analytics is helpful for locating patterns and measuring change, but a usability review can begin without it. Reliable before-and-after conclusions require appropriate data and enough comparable activity." },
      { question: "Is A/B testing always necessary?", answer: "No. Low-traffic stores often cannot support dependable split tests. Clear usability or technical problems can be corrected directly, while more uncertain ideas should be treated as hypotheses and measured where feasible." },
    ],
    relatedServices: ["shopify-store-redesign", "product-seo", "klaviyo-email-marketing"],
    relatedArticles: ["shopify-traffic-no-sales", "product-page-optimization-search-ai"],
  },
  {
    slug: "wix-website-development",
    name: "Wix Website Development",
    category: "E-commerce website development",
    description: "Custom Wix e-commerce design, store configuration, SEO foundations, responsive implementation, and content-management guidance.",
    definition: "Wix website development combines design, store configuration, content structure, and platform settings within the Wix environment. QOA Creative Tech creates manageable Wix experiences for businesses whose needs fit the platform's capabilities.",
    audience: "This service is for small e-commerce businesses and founders who want a polished Wix presence with clear product presentation and a website they can maintain confidently.",
    problems: [
      "A starter template does not present the brand or products effectively.",
      "Store settings, navigation, mobile layouts, and content are only partially configured.",
      "Basic metadata and page structure have not been considered.",
      "The owner is unsure how to update products and content after launch.",
    ],
    deliverables: [
      "Wix page structure and custom visual design",
      "Wix store and product presentation configuration",
      "Responsive layout and mobile checks",
      "On-page SEO foundations available within Wix",
      "Essential content, contact, and internal-link setup",
      "Content-management walkthrough or handover guidance",
    ],
    process: [
      { title: "Confirm platform fit", description: "We review the required products, functionality, integrations, and future needs before recommending implementation in Wix." },
      { title: "Design the experience", description: "We organize the pages, product presentation, navigation, and visual system around the brand and its customers." },
      { title: "Configure and populate", description: "We build the agreed pages, configure the store, and add supplied content and essential settings." },
      { title: "Test and hand over", description: "We check responsive layouts and important actions, then explain the agreed content-management workflow." },
    ],
    benefits: [
      "A Wix website tailored to the business rather than left as a generic template",
      "Clear product and content presentation across screen sizes",
      "SEO foundations aligned with the controls Wix provides",
      "A practical handover for routine content and product updates",
    ],
    faqs: [
      { question: "Is Wix suitable for e-commerce?", answer: "Wix can suit smaller stores with requirements that match its available commerce features and integrations. Complex catalogs, custom workflows, or specialized operational needs should be assessed before choosing the platform." },
      { question: "Can you redesign my existing Wix website?", answer: "Yes. The current pages, store settings, apps, and content can be reviewed to decide whether a focused redesign or a broader rebuild is more appropriate." },
      { question: "Can you help with Wix SEO?", answer: "Yes, within the controls available on Wix. Work can include page intent, titles, descriptions, headings, internal links, image information, and indexing settings." },
      { question: "Will I be able to update the website myself?", answer: "That is a common goal of Wix builds. The handover can cover the agreed routine tasks, such as editing content or managing products, without requiring the owner to handle design implementation." },
    ],
    relatedServices: ["woocommerce-website-development", "ecommerce-seo-services", "ecommerce-conversion-optimization"],
    relatedArticles: ["product-page-optimization-search-ai", "shopify-traffic-no-sales"],
  },
  {
    slug: "woocommerce-website-development",
    name: "WooCommerce Website Development",
    category: "E-commerce website development",
    description: "WooCommerce store planning, WordPress theme implementation, product setup, plugin integration, SEO foundations, and technical care.",
    definition: "WooCommerce website development builds an e-commerce experience on WordPress using WooCommerce, a suitable theme, and carefully selected extensions. QOA Creative Tech focuses on clear store structure, maintainable configuration, and a customer journey that fits the business.",
    audience: "This service is for businesses that need WordPress content flexibility alongside e-commerce, or existing WooCommerce merchants seeking a more coherent storefront and technical setup.",
    problems: [
      "WordPress, theme, plugin, hosting, and store settings have grown into a difficult-to-maintain combination.",
      "The product catalog and editorial content are not connected effectively.",
      "Updates, performance, security, or extension conflicts create operational risk.",
      "The storefront does not provide a consistent experience across devices.",
    ],
    deliverables: [
      "WooCommerce architecture, page, and catalog planning",
      "WordPress theme and storefront design implementation",
      "Product, category, payment, shipping, and essential store configuration",
      "Plugin evaluation and agreed integrations",
      "SEO foundations, responsive checks, and launch review",
      "Ongoing technical-support scope where agreed",
    ],
    process: [
      { title: "Review the WordPress ecosystem", description: "We assess hosting, theme, extensions, content, catalog, and operational requirements before changing the setup." },
      { title: "Plan a maintainable build", description: "We agree on the templates, functionality, and integrations needed while avoiding unnecessary extension overlap." },
      { title: "Implement the store", description: "We configure WooCommerce and WordPress, apply the design, and connect relevant products, collections, and resources." },
      { title: "Test and document", description: "We review customer journeys, responsive layouts, key settings, and update considerations, then document the resulting setup." },
    ],
    benefits: [
      "A storefront that can share a coherent WordPress content ecosystem",
      "Carefully scoped functionality instead of unnecessary plugin accumulation",
      "Clearer product discovery and responsive shopping journeys",
      "A documented technical foundation for future maintenance",
    ],
    faqs: [
      { question: "Why choose WooCommerce instead of Shopify?", answer: "WooCommerce can suit businesses that need WordPress content control and are prepared to manage hosting, updates, and extensions. Shopify may be simpler for teams preferring a hosted commerce environment; the choice depends on actual requirements." },
      { question: "Can you improve an existing WooCommerce store?", answer: "Yes. A review of the current theme, plugins, hosting, catalog, and content helps determine whether targeted improvements or a larger rebuild is safer and more useful." },
      { question: "Do WooCommerce websites need ongoing maintenance?", answer: "Yes. WordPress core, themes, plugins, backups, security, and compatibility need deliberate management. The exact maintenance scope should reflect the site's hosting and business criticality." },
      { question: "Can WooCommerce support SEO content?", answer: "Yes. WordPress can connect product pages with collections, guides, and other editorial content. Good results still require sound templates, technical settings, useful writing, and internal linking." },
    ],
    relatedServices: ["wix-website-development", "technical-seo", "ecommerce-seo-services"],
    relatedArticles: ["product-page-optimization-search-ai", "what-is-generative-engine-optimization"],
  },
];

export const getServiceBySlug = (slug: string) => serviceDetails.find((service) => service.slug === slug);
