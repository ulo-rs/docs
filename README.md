# Ulo documentation

The documentation site for [ulo-rs](https://github.com/ulo-rs/ulo), built with
[fumadocs](https://fumadocs.dev) on Next.js.

```bash
pnpm install
pnpm dev      # http://localhost:3000
```

## Layout

| Path | What lives there |
| --- | --- |
| `content/docs/` | Every page, as MDX. `meta.json` in a folder sets its title and page order. |
| `src/app/page.tsx` | The landing page at `/`. |
| `src/components/mdx/` | Components available to MDX, registered in `src/mdx-components.tsx`. |
| `src/lib/layout.shared.tsx` | Nav title and links shared by every layout. |

## Writing

Pages need `title` and `description` frontmatter. The description is the search
result and the meta tag: one line, ending in a full stop, that names what the
page covers.

`<FromNest>` renders a collapsed "Coming from NestJS" aside. Use it only where a
NestJS habit produces wrong Ulo code and the correction is local to the page.
The full decorator-to-macro map lives on `/docs/coming-from-nestjs` and is not
repeated inline.

`<RequestPipeline />` draws the HTTP pipeline as nested layers, on
`/docs/request-lifecycle`. Its layers are data at the top of
`src/components/mdx/pipeline.tsx`; change them when the order changes.

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to the deployed origin. Open Graph image URLs are
resolved against it, and links shared without it point at localhost.
