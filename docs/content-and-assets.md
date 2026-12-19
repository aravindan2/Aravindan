# Content and asset notes

- Project and article metadata is validated in `src/content.config.ts`.
- New entries default to drafts. Only entries with `draft: false` become public routes.
- Use HTTPS for repository, publication, and demo URLs. Never imply a live demo unless the URL has been checked.
- Every screenshot needs an informative alt, caption, source/credit, checked date, and privacy review recorded in `docs/evidence-register.md`.
- Use `sitePath()` for local links and public assets so `/Aravindan/` works in production.
- Keep personal data, private datasets, real journal content, credentials, and unapproved resume variants out of `public/` and public Markdown.
