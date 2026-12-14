# Complete AEO and GEO Implementation

## What will change
- Preserve the current QOA Creative Tech branding, layouts, animations, portfolio evidence, contact form, prices, and Paystack checkout.
- Turn the existing services overview into a connected content architecture with substantial dedicated pages for Shopify development, Shopify redesign, e-commerce SEO, technical SEO, product SEO, AEO/GEO and AI search visibility, Klaviyo email marketing, conversion optimization, Wix development, and WooCommerce development.
- Give each service page an answer-first introduction, clear audience and problems, deliverables, process, benefits, relevant FAQs, related services/resources, and a contact action. Use only claims supported by the existing website or the supplied brief.
- Add a Resources section with practical, original educational articles prioritized around e-commerce visibility, AEO, GEO, product-page optimization, and converting Shopify traffic. Link articles and related services in both directions.
- Strengthen entity consistency and internal discovery without hidden text, keyword stuffing, fabricated ratings, unsupported results, or unnecessary redesign.

## Technical details
- Extend the existing React Router and route-aware Helmet setup with unique titles, descriptions, canonicals, social metadata, and index rules; keep checkout out of the sitemap and mark it noindex.
- Use connected JSON-LD graphs for Organization, WebSite, WebPage, Service, BreadcrumbList, Person, and BlogPosting where supported by visible page content. Avoid FAQPage markup and duplicate/conflicting schema.
- Update the existing static XML sitemap with every public indexable route on `https://qoacreative.sbs`; omit fabricated `lastmod` dates.
- Update robots.txt to allow search and user-directed AI discovery crawlers while blocking training-only crawlers such as GPTBot and ClaudeBot. Keep public rendering assets crawlable.
- Add valid Markdown `public/llms.txt` and `public/llms-full.txt` files describing the business and linking to public services and resources. These support machine readability but do not guarantee AI indexing or citations.
- Reuse existing design tokens and shared components, with data-driven service/article templates to avoid duplicate code and thin pages.
- Verify metadata and JSON-LD, headings, internal links, direct-route loading, mobile layouts, crawl files, contact/checkout behavior, and build/runtime logs. Add focused tests for route coverage, public URL inclusion, and checkout exclusion where the project’s test setup supports them.

## External setup still required
- Google Search Console, GA4, Bing Webmaster Tools, and AI-referral reporting require the owner’s external accounts; no analytics access or performance data will be invented.
- Search rankings, indexing, AI citations, and Core Web Vitals field data cannot be guaranteed by these changes.
