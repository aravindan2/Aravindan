# Publishing projects and writing

Content lives in Markdown collections. Add a flat kebab-case file to `src/content/projects/` or `src/content/blog/`; Astro validates the frontmatter during the build.

## Publish a post

Create `src/content/blog/my-new-post.md` using an existing draft as a schema example. Set a real `pubDate`, add source links where needed, and keep `draft: true` while writing. Review the built page locally before changing it to `draft: false`.

```bash
npm run dev
npm run build
git add src/content/blog/my-new-post.md
git commit -m "Publish: article title"
git push
```

The GitHub Pages workflow deploys commits merged to `main`; review the preview before merging. Draft entries are excluded from indexes and static routes. Do not publish AI-generated prose under Aravindan's name without editorial review.

## Add a project

Add `src/content/projects/project-name.md` with title, summary, category, kind, technologies, status, repository (if verified), `draft`, and `verification`. Add imagery only after confirming its source, public-use permission, alt text, caption, and privacy. Record it in `docs/evidence-register.md`. The archive and case-study route are generated from the collection; no UI edit is required.
