# Adding a blog post

1. Copy `blueprint.ts` to `content/blog/posts/<slug>.ts` and replace every slot. Keep `draft: true` until Dr. Smita has reviewed it.
2. Import it in `content/blog/index.ts` and add it to `POSTS`.
3. Run `npm run build && npm run check:content`. Posts must have 2,500+ words in the rendered page and no banned words.
4. Set `draft: false` and deploy. The post appears on `/blog/`, in its topic filter and in the sitemap.

The structure is sized for about 3,000 words (see the word budget in `types.ts`). Figures can reuse the treatment illustration kit (`kind: "scene"`) or a clinic photo (`kind: "img"`).
