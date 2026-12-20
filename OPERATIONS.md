# Toolome operations

Rule: nothing goes out (newsletter, outreach email, social post) without explicit owner approval.

## Daily (~15 min, automatable)
1. **New releases**: scan bioRxiv/arXiv (q-bio, cs.LG+bio), GitHub trending, X and Hugging Face for new bio-AI tools. Add 1–3 to `src/data/tools.json` with fresh `added` dates (set `released` + `source` for new releases; the home page shows the last 14 days automatically). Never add a tool whose URL can't be verified. Never list work under anonymous review.
2. **Audit**: `npm run check` (L1 data rules → build → L3 dist checks; must pass with 0 ERROR). Weekly or after adding tools: `python3 scripts/audit.py --online --fix-stars --fix-archived` to refresh GitHub stars/`starsChecked` and the `archived` flag (drives the "Archived repo" badge) and flag archived/moved/404 repos and license mismatches (report only), plus `--links --stamp-checked` for a link-liveness report in `audit-report.json` that also sets `lastChecked` to today on every tool whose links all returned 2xx (others keep their last real date). Run it daily after intake. Never use a script that regenerates `tools.json`.
3. **One SEO improvement**: e.g. a richer description on one tool page, a category intro paragraph, a comparison page ("Tangram vs cell2location"), internal links, or a fix flagged in Google Search Console.
4. `npm run check` must pass → commit → push → run `scripts/deploy-pages.sh` (GitHub Pages; pushing alone does NOT deploy). Then verify the change on https://toolome.bio.

## Machine-readable exports
`/llms.txt`, `/llms-full.txt`, `/api/*.json`, `/api/openapi.json`, `/tools/<slug>.md` and `/category/<cat>.md` are generated from `tools.json` at build time (`src/lib/export.js`, `src/pages/api/`); nothing to maintain by hand. `scripts/check_dist.py` (H7) verifies they match `tools.json`. Schema docs live at `/api/`.

## Weekly report (Mondays)
Tools added/removed, broken links, traffic (Search Console clicks & impressions, top queries), newsletter subscribers, next week's SEO focus.

## Newsletter workflow (The Toolome Weekly)
1. Draft Sunday: 5–8 new tools, 1 deep-dive.
2. **Send draft to owner for approval. Do not send without explicit approval.**
3. After approval: send via Resend (not yet wired; signup form posts to placeholder `/api/subscribe`).


## IndexNow (Bing, and search engines that use the Bing index, including ChatGPT search)
After `scripts/deploy-pages.sh`, notify IndexNow of new or changed pages:
`node scripts/ping-indexnow.mjs --changed-since <gh-pages commit before the deploy>` (compares `dist/` with that gh-pages commit), or `node scripts/ping-indexnow.mjs --since $(date +%F)` for pages whose sitemap lastmod is today. `--dry-run` prints the URL list without sending. The key file is `public/461d6104678a4c28b98f8b4fe143f4f2.txt` (live at https://toolome.bio/461d6104678a4c28b98f8b4fe143f4f2.txt).

## Long-tail fields and deep comparisons
`src/data/tool-facts.json` holds curated "at a glance" facts (weights, compute, one-line vs alternative) shown on tool pages; `src/data/compare-deep.json` holds key differences, sourced benchmarks and "when to pick which" for selected `/compare/` pages. Only add values copied from the repository, paper or official leaderboard.
