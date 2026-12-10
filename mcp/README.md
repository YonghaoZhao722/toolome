# toolome-mcp

MCP (Model Context Protocol) server for [Toolome](https://toolome.bio), a curated, hand-verified directory of AI tools for biology. It reads the site's static JSON API (`https://toolome.bio/api/tools.json`), so results always match the live site.

## Tools

| Tool | Input | Returns |
| --- | --- | --- |
| `search_tools` | `query?`, `category?`, `license_class?`, `commercial_ok?`, `limit?` (1-50, default 10) | Ranked compact records: slug, name, category, description, license, license class, commercial-use label, pricing, release date, Toolome URL, website, GitHub, paper DOI |
| `get_tool` | `slug` | Full record: tags, license for code and weights, links, paper `{url, doi, venue, year}`, dates, GitHub stars, specs |
| `list_categories` | none | Category ids, names, descriptions and tool counts |
| `recent_tools` | `days?` (default 14), `category?`, `limit?` | Tools released or first public in the window, newest first |

`license_class` is one of `permissive`, `copyleft`, `proprietary`, `non-commercial`, `mixed`, `unknown`. `commercial_ok: true` keeps permissive, copyleft and proprietary entries; `false` keeps non-commercial, mixed and unknown ones. These classes are Toolome's reading of the published license; confirm with the linked license source before relying on them.

All tools are read-only.

## Use

Package: [toolome-mcp on npm](https://www.npmjs.com/package/toolome-mcp). In Claude Desktop, Cursor or any MCP client that launches stdio servers, add this to `claude_desktop_config.json` (Claude Desktop) or `~/.cursor/mcp.json` / `.cursor/mcp.json` (Cursor):

```json
{
  "mcpServers": {
    "toolome": { "command": "npx", "args": ["-y", "toolome-mcp"] }
  }
}
```

Claude Code: `claude mcp add toolome -- npx -y toolome-mcp`

Node 18 or newer. Run from a checkout of this repo with `cd mcp && npm install && node src/index.js`.

## Data and caching

- `GET /api/categories.json` (about 7 KB) tells the server the current `dataVersion`. The 660 KB `tools.json` is downloaded only when that version differs from the cached copy.
- The cache lives in the OS temp directory (`toolome-mcp-cache/tools.json`), is re-checked at most once an hour per process, and is used as a fallback when the network is unavailable.
- Environment variables: `TOOLOME_BASE_URL` (default `https://toolome.bio`), `TOOLOME_CACHE_DIR`.

## Related machine-readable endpoints

- `https://toolome.bio/llms.txt`, `https://toolome.bio/llms-full.txt`
- `https://toolome.bio/api/openapi.json` (OpenAPI 3.1 for the static JSON endpoints), docs at `https://toolome.bio/api/`
- Browser agents: every toolome.bio page registers the same four tools through [WebMCP](https://webmachinelearning.github.io/webmcp) (`document.modelContext`) when the browser supports it.

## Test

`npm test` starts the server over stdio with the official MCP SDK client, lists the tools and runs search, get_tool, list_categories and recent_tools against the live API.

## Publish (maintainer)

```
cd mcp
npm login
npm publish --access public --dry-run   # inspect the file list
npm publish --access public
```
