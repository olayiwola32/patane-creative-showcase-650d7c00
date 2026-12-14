# Project Architecture Rules
- Keep page-specific content in the existing route modules and shared navigation/footer in `src/components`, so the established routes and checkout boundaries remain stable.
- Manage route-specific titles, descriptions, canonicals, and page schemas through one route-aware Helmet head in `src/App.tsx`, while keeping sitewide metadata and Organization schema in `index.html`.
- Serve the founder portrait from a same-origin public asset so the custom domain does not depend on preview-only asset routing.
- Use a Vercel SPA rewrite to the built `index.html` so direct React Router routes work after refresh on the custom domain.
- Keep detailed service and educational article content in `src/data`, rendered through shared route templates, so metadata, schema, internal links, sitemaps, and llms files can reuse one source of truth.
