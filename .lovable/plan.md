# Plan

## User-facing changes
- Restore the Olive&Coop images and promotional video on the custom domain, add the four supplied project screenshots, place the case study first, and make verified sales and traffic evidence easy to inspect.
- Add a visible, animated five-specialist team section before “What guides us,” with roles, short introductions, specialties, websites, and portraits or the requested logo.
- Ensure Home, Services, About, Portfolio, Pricing, Testimonials, Contact, and Checkout can be reloaded directly on the current Vercel-hosted domain.

## Technical approach
- Reference existing and newly uploaded Lovable media through the published asset-serving origin, since the current custom domain is served by Vercel and does not resolve Lovable’s relative asset paths.
- Keep specialist profiles in the existing About page; use publicly verifiable source information and hold profiles whose supplied sites are unavailable until the user provides working pages.
- Add a Vercel SPA rewrite to `index.html`, preserving the existing React Router routes.
- Validate the portfolio gallery/video, About section, and direct route requests at desktop and mobile sizes; check the current build and runtime logs.