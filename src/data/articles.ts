export interface ArticleSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: Array<{ title: string; description: string }>;
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  category: string;
  introduction: string[];
  takeaways: string[];
  sections: ArticleSection[];
  relatedServices: string[];
}

export const articles: Article[] = [
  {
    slug: "what-is-answer-engine-optimization",
    title: "What Is Answer Engine Optimization (AEO)?",
    description: "Learn what Answer Engine Optimization means, how it relates to SEO, and how e-commerce brands can create clearer, more useful answers.",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    readingTime: "7 min read",
    category: "AI search visibility",
    introduction: [
      "Answer Engine Optimization (AEO) is the practice of structuring accurate information so search engines and AI assistants can identify a direct answer, understand its context, and connect it to the right source.",
      "For an e-commerce business, AEO is not a separate trick layered onto a website. It is the combination of useful content, clear brand information, sound technical SEO, and answers written around real customer questions.",
    ],
    takeaways: [
      "A direct answer should appear near the question or heading it addresses.",
      "The rest of the page should add context, evidence, and practical next steps.",
      "Structured data can clarify visible information but cannot guarantee an answer placement or citation.",
      "AEO works best when the underlying content and technical SEO are already sound.",
    ],
    sections: [
      {
        heading: "What is an answer engine?",
        paragraphs: [
          "An answer engine attempts to respond to a person's question directly rather than presenting only a list of pages to investigate. Traditional search features, voice assistants, and AI search experiences can all use different forms of answer generation or extraction.",
          "These systems still need reliable source material. A page is easier to interpret when its purpose is clear, its statements are attributable, and the answer is not hidden inside vague promotional language.",
        ],
      },
      {
        heading: "How is AEO different from SEO?",
        paragraphs: [
          "SEO improves a website's discovery and visibility in search. AEO focuses more specifically on making a clear answer easy to identify and understand. The two overlap heavily: crawling, indexing, page relevance, internal links, and useful content remain important in both.",
          "AEO should not create a second set of machine-only pages. The same visible page should help the reader first, with headings and concise explanations that also make the information easier for machines to parse.",
        ],
        bullets: [
          "SEO often emphasizes the right landing page for a search intent.",
          "AEO emphasizes the clearest useful answer within that landing page.",
          "Both require accessible pages, trustworthy information, and consistent site structure.",
        ],
      },
      {
        heading: "How to structure an answer-first e-commerce page",
        steps: [
          { title: "Start with the real question", description: "Use customer emails, support conversations, search queries, and buying objections to identify questions worth answering. Do not generate unrelated FAQs simply to add keywords." },
          { title: "Give a concise answer first", description: "Place a direct two- or three-sentence answer immediately after the relevant heading. Define the concept or state the practical response before adding qualifications." },
          { title: "Add useful supporting detail", description: "Explain who the answer applies to, important exceptions, examples, steps, and links to related information. This context prevents a short answer from becoming misleading." },
          { title: "Connect the source and topic", description: "Use descriptive headings, visible authorship where appropriate, consistent business information, and links to related services or evidence." },
          { title: "Check technical accessibility", description: "Confirm the page can be reached, rendered, crawled, and associated with the correct canonical URL. Align any schema with visible content." },
        ],
      },
      {
        heading: "Which e-commerce questions deserve direct answers?",
        paragraphs: [
          "The best questions are specific to the page and its audience. A product page might answer delivery, compatibility, sizing, materials, or returns questions. A service page might explain what the service includes, who needs it, and how the process works.",
        ],
        bullets: [
          "What does this product or service include?",
          "Who is it suitable for, and who needs a different option?",
          "What problem does it solve?",
          "What should a customer prepare before getting started?",
          "Which limitations, costs, or dependencies affect the decision?",
        ],
      },
      {
        heading: "Does FAQ schema guarantee AEO visibility?",
        paragraphs: [
          "No. A visible FAQ can be useful without FAQPage structured data. Schema should represent real visible content and follow current search-engine guidance; it is not a switch that forces a rich result or an AI citation.",
          "Likewise, an llms.txt file can provide a concise map of public content, but support is not universal. It does not replace crawlable pages, useful answers, or external discovery.",
        ],
      },
      {
        heading: "How should a business measure AEO?",
        paragraphs: [
          "Measurement should combine available evidence rather than rely on a single score. Depending on the tools connected, a business can review organic landing-page performance, branded queries, AI-platform referrals, engagement, qualified enquiries, and a documented sample of answer-engine results.",
          "Manual answer checks are snapshots, not stable rankings. Personalization, location, prompts, and model updates can change what a person sees. Record the date and context of any check and avoid treating one appearance as guaranteed ongoing visibility.",
        ],
      },
    ],
    relatedServices: ["aeo-geo-ai-search-visibility", "ecommerce-seo-services", "technical-seo"],
  },
  {
    slug: "what-is-generative-engine-optimization",
    title: "What Is Generative Engine Optimization (GEO)?",
    description: "A practical explanation of Generative Engine Optimization, including entity clarity, evidence, attribution, internal links, and measurement limits.",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    readingTime: "8 min read",
    category: "AI search visibility",
    introduction: [
      "Generative Engine Optimization (GEO) is the practice of making a brand's public information easier for generative AI systems to interpret, contextualize, and potentially use when forming an answer.",
      "The goal is not to insert a brand into every possible response. It is to publish accurate, distinctive, well-attributed material around the subjects the business genuinely understands and the customers it actually serves.",
    ],
    takeaways: [
      "Generative systems need clear entities, topics, sources, and context.",
      "Original explanations and verifiable examples are more useful than repeated generic claims.",
      "GEO extends technical SEO and content quality rather than replacing them.",
      "No implementation can guarantee an AI mention, citation, or recommendation.",
    ],
    sections: [
      {
        heading: "What does a generative engine need to understand?",
        paragraphs: [
          "A generative system may need to reconcile several pieces of information: what a business is called, what it does, which audience it serves, how one page relates to another, and why a particular statement is relevant to the user's question.",
          "That understanding becomes harder when a site uses inconsistent names, vague service labels, orphaned pages, unsupported statistics, or contradictory descriptions. GEO begins by removing that ambiguity.",
        ],
      },
      {
        heading: "Build a clear and consistent brand entity",
        bullets: [
          "Use one public business name and official website consistently.",
          "Explain the business category, services, platforms, audience, and geographic markets where genuinely supported.",
          "Keep contact information and social profile references consistent.",
          "Connect founder, organization, service, article, and website entities with accurate structured data.",
          "Do not invent addresses, certifications, ratings, awards, or client outcomes to make the entity appear stronger.",
        ],
        paragraphs: [
          "An Organization schema can support this clarity, but the visible website remains essential. Structured data should describe what visitors can actually find, not create a more impressive business than the page presents.",
        ],
      },
      {
        heading: "Create topical connections, not isolated keywords",
        paragraphs: [
          "A useful content architecture shows how subjects relate. For example, Shopify development connects to redesign, technical SEO, product SEO, conversion optimization, and email retention. Each page should have a distinct purpose and link to the next relevant concept.",
          "This helps readers continue their research and gives machines explicit context about the relationship between pages. Repeating the same generic article under several titles does not create the same value.",
        ],
      },
      {
        heading: "Make information citation-ready",
        steps: [
          { title: "Use descriptive headings", description: "State the question or subject plainly so a reader can identify the section's purpose without interpreting clever copy." },
          { title: "Make specific, supportable statements", description: "Explain methods, constraints, and terminology. Attach real project figures only to the project and reporting period they describe." },
          { title: "Show the source", description: "Use visible author information for editorial content, a publisher identity, publication and update dates, and links to relevant first-party evidence." },
          { title: "Add original value", description: "Include practical decision criteria, implementation steps, or lessons drawn from genuine work rather than paraphrasing existing articles." },
          { title: "Keep the content current", description: "Review material when platforms, policies, services, or facts change. Update the visible date only when a meaningful review or revision occurs." },
        ],
      },
      {
        heading: "Technical foundations still matter",
        paragraphs: [
          "Clear writing cannot help a system that cannot access the page. Public URLs should return appropriate responses, important content should not exist only behind an unlinked dialog, canonical signals should be consistent, and private or transactional pages should not be presented as public resources.",
          "AI search crawlers and AI training crawlers can have different purposes. Site owners can make separate robots.txt choices for each. Allowing a discovery crawler does not guarantee inclusion, and blocking a training crawler need not mean opting out of search answers.",
        ],
      },
      {
        heading: "What GEO cannot promise",
        paragraphs: [
          "A business cannot responsibly guarantee that ChatGPT, Claude, Perplexity, Google AI experiences, or any other system will cite it. Retrieval, ranking, summarization, and citation decisions belong to those platforms and may vary by query and user context.",
          "The practical objective is to remove avoidable ambiguity and publish material worth retrieving. Measurement can then use real referral traffic, enquiries, branded demand, search data, and dated manual observations rather than fabricated visibility metrics.",
        ],
      },
    ],
    relatedServices: ["aeo-geo-ai-search-visibility", "technical-seo", "ecommerce-seo-services"],
  },
  {
    slug: "shopify-traffic-no-sales",
    title: "Why Shopify Stores Get Traffic but Don't Generate Sales",
    description: "A practical framework for diagnosing Shopify traffic without sales across visitor intent, product clarity, mobile UX, trust, and measurement.",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    readingTime: "8 min read",
    category: "Conversion optimization",
    introduction: [
      "A Shopify store can receive substantial traffic without generating sales when the visitors, landing pages, product information, or purchase journey do not align. Traffic volume alone does not show whether people have a reason or ability to buy.",
      "The correct response is diagnosis before redesign. Start by identifying where relevant visitors lose confidence or encounter friction, then change the part of the journey supported by evidence.",
    ],
    takeaways: [
      "Check traffic quality before assuming the storefront is the only problem.",
      "Review the complete mobile journey from landing page to checkout.",
      "Make product value, delivery, returns, and trust information easy to find.",
      "Use reliable measurement and avoid declaring a winner from too little data.",
    ],
    sections: [
      {
        heading: "1. Check whether the traffic matches the offer",
        paragraphs: [
          "Visitors from an unrelated keyword, broad social audience, or misleading advertisement may never have intended to purchase the product. A high session count can therefore coexist with low purchase intent.",
          "Segment available reports by landing page, source, device, and geography. Look for patterns rather than judging the entire store from one aggregate conversion rate.",
        ],
        bullets: [
          "Does the search query or advertisement match the landing-page content?",
          "Are visitors arriving on the most relevant product or collection?",
          "Do unusual traffic spikes coincide with a campaign, bot activity, or a new audience?",
          "Are shipping, currency, or product availability suitable for the visitor's market?",
        ],
      },
      {
        heading: "2. Make the product understandable before asking for a purchase",
        paragraphs: [
          "A shopper should be able to identify what the product is, why it is useful, which variant suits them, and what happens after ordering. Supplier copy and attractive photography alone may not answer those questions.",
          "Prioritize the information that affects the buying decision. Specifications, dimensions, compatibility, delivery expectations, returns, and genuine customer concerns should be readable without hunting through disconnected tabs.",
        ],
      },
      {
        heading: "3. Inspect the mobile journey as a customer",
        paragraphs: [
          "A polished desktop page can still hide important information behind small controls, long sections, sticky elements, or slow-loading media on a phone. Test the actual journey rather than only viewing the homepage at a narrow width.",
        ],
        steps: [
          { title: "Arrive on a real landing page", description: "Use a common campaign or organic landing page and check whether its first screen matches the visitor's expectation." },
          { title: "Find and compare a product", description: "Test navigation, search, collection filters, variant selection, images, specifications, and delivery information." },
          { title: "Start the purchase process", description: "Check add-to-cart behavior, cart editing, discount fields, errors, and the handoff to checkout without submitting a real payment." },
          { title: "Record the exact friction", description: "Document the page, device, action, and observed problem so the fix addresses a reproducible issue rather than a general impression." },
        ],
      },
      {
        heading: "4. Resolve trust and cost surprises",
        paragraphs: [
          "A new visitor may need clear contact information, delivery timing, return conditions, secure-payment context, and evidence that the business is real. Unexpected shipping costs or unclear terms late in the journey can undo earlier interest.",
          "Trust is not a collection of unsupported badges. Use genuine policies, verifiable contact channels, accurate testimonials where permission exists, and precise product claims.",
        ],
      },
      {
        heading: "5. Verify tracking before comparing results",
        paragraphs: [
          "Analytics should distinguish meaningful actions such as product views, add-to-cart events, checkout starts, purchases, and qualified enquiries. Missing or duplicated events can make a healthy journey look broken or create false confidence.",
          "After a change, compare equivalent traffic and time periods where possible. Small stores may not have enough data for a dependable A/B test; obvious usability defects can still be fixed without waiting for statistical significance.",
        ],
      },
      {
        heading: "A practical order of work",
        bullets: [
          "First correct broken functionality, tracking errors, and misleading traffic sources.",
          "Then address unclear product information, mobile friction, delivery surprises, and missing policies.",
          "Next improve navigation, collection structure, and internal links between relevant guidance and products.",
          "Only then evaluate more uncertain design ideas through an appropriate measurement plan.",
        ],
        paragraphs: [
          "This order keeps conversion work connected to customer needs. A new visual design may help, but it should not be used to conceal an unresolved traffic, product, technical, or trust problem.",
        ],
      },
    ],
    relatedServices: ["ecommerce-conversion-optimization", "shopify-store-redesign", "klaviyo-email-marketing"],
  },
  {
    slug: "product-page-optimization-search-ai",
    title: "How to Optimize Product Pages for Search Engines and AI",
    description: "Improve product pages with specific information, clear structure, genuine FAQs, internal links, and accurate Product structured data.",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    readingTime: "8 min read",
    category: "E-commerce SEO",
    introduction: [
      "An optimized product page helps a shopper evaluate the item and helps a search or answer system understand exactly what is being offered. Those goals reinforce each other when the page contains specific, accurate, visible information.",
      "Optimization is not repeating a product keyword in every paragraph. It is the disciplined improvement of product identity, search intent, media, specifications, policies, internal links, and structured data.",
    ],
    takeaways: [
      "Write for the exact product and customer decision rather than copying generic supplier text.",
      "Keep critical buying information visible and easy to scan.",
      "Use genuine questions, reviews, prices, availability, and ratings only.",
      "Connect the product to relevant collections and educational content.",
    ],
    sections: [
      {
        heading: "Start with an unambiguous product identity",
        paragraphs: [
          "The product title and opening description should identify the item, its main distinguishing attributes, and the intended use where relevant. Variant names, model numbers, sizes, materials, and compatibility should be consistent wherever they appear.",
          "A clear identity reduces ambiguity for shoppers and machines. It also makes metadata, image alt text, internal links, and Product structured data easier to keep aligned.",
        ],
      },
      {
        heading: "Replace thin copy with useful buying information",
        paragraphs: [
          "Supplier descriptions can contain accurate specifications but still leave important questions unanswered. Add value by explaining how the product is used, what distinguishes its variants, what is included, and which limitations matter.",
        ],
        bullets: [
          "Key features and the practical benefit of each",
          "Dimensions, materials, compatibility, ingredients, or technical specifications as applicable",
          "What is included in the package and what must be purchased separately",
          "Care, setup, sizing, or usage guidance",
          "Delivery timing, returns, warranty, and other genuine purchase conditions",
        ],
      },
      {
        heading: "Structure the page for quick understanding",
        steps: [
          { title: "Lead with the essential decision information", description: "Keep the product name, core value, price, variants, availability, and primary action coherent and easy to locate." },
          { title: "Use descriptive sections", description: "Organize details under headings such as specifications, sizing, delivery, or care rather than one undifferentiated block of text." },
          { title: "Answer genuine questions", description: "Add concise answers based on customer concerns. Avoid irrelevant FAQs inserted only to increase keyword coverage." },
          { title: "Support the media", description: "Use accurate product images, descriptive alt text, and captions or context where they help interpretation. Do not use alt text as a keyword list." },
        ],
      },
      {
        heading: "Connect products to the rest of the store",
        paragraphs: [
          "Internal links help visitors and crawlers reach related collections, complementary products, sizing guides, care instructions, and editorial resources. Anchor text should describe the destination naturally.",
          "These links also clarify topical relationships. A product page should not be isolated from the collection that establishes its context or the guide that answers a pre-purchase question.",
        ],
      },
      {
        heading: "Align Product structured data with visible content",
        paragraphs: [
          "Product schema can identify information such as name, image, description, brand, offers, price, currency, and availability. Every value must be accurate and supported by the page. Reviews and aggregate ratings require genuine visible review content; never fabricate them for markup.",
          "Valid structured data does not guarantee a rich result or AI citation. Its purpose is to reduce ambiguity, not to force a search feature.",
        ],
      },
      {
        heading: "Review performance at the template level",
        paragraphs: [
          "A handful of manually improved products will not fix a catalog-wide template problem. Review representative pages across product types, devices, traffic sources, and stock states, then document reusable changes.",
          "Where search and analytics accounts are available, use real queries, indexing, engagement, and purchase evidence to choose the next improvements. Different products can require different information even when they share one template.",
        ],
      },
    ],
    relatedServices: ["product-seo", "ecommerce-seo-services", "ecommerce-conversion-optimization"],
  },
];

export const getArticleBySlug = (slug: string) => articles.find((article) => article.slug === slug);
