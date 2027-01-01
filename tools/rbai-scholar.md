# RBAi Scholar

Semantic, exact-term and hybrid search over 24M+ biomedical journal abstracts for researchers and AI assistants, available as a web search, remote MCP server and REST API.

- Category: [Bio LLM agents & copilots](https://toolome.bio/category/agents/)
- Website: https://thedreamlabinnovations.com/rbai-scholar
- Code: https://github.com/Insightwithhari/rbai-scholar
- Paper: https://doi.org/10.64898/2026.11.26.769466 (bioRxiv preprint 2026)
- DOI: 10.64898/2026.11.26.769466
- License: Proprietary (Hosted search service is proprietary and its code is not published; companion repository code is MIT; benchmark data and documentation are CC BY 4.0) — Proprietary (paid or negotiated license)
- License source: https://github.com/Insightwithhari/rbai-scholar#cite-and-licence
- Pricing: No-cost tier + paid plans
- Tags: literature, literature-search, search, semantic-search, pubmed, mcp-server, biomedical
- First public: 2026-10-04
- GitHub stars: 1
- Last checked: 2026-12-30

## Specs

- task: Biomedical literature search by meaning, exact terms or both; paper lookup; similar-paper, reference and citation retrieval
- input: Natural-language questions, gene symbols, variants, accessions, quoted phrases and Boolean queries; PMIDs or DOIs (up to 50 per lookup); filters for year, journal, author, access, citations, language and study type
- output: Published papers with DOI, PubMed ID when available, authors, journal, year, citation count and abstract; RIS or BibTeX export
- corpus: 24M+ biomedical journal abstracts, more than 20M of them in PubMed; searches titles and abstracts, not full texts
- backbone: Qwen3-Embedding-0.6B
- actions: Six read-only MCP tools: search_corpus, search_corpus_keyword, get_papers, find_similar_papers, get_references, get_citing_papers
- weights: No (hosted proprietary service)
- interface: Web; remote MCP server at https://scholar.thedreamlabinnovations.com/v1/mcp for ChatGPT, Claude, Cursor, VS Code and other clients; REST API
- access: REST API allows 10 searches a day without a key; standard key allows 20 searches a day; Pro key allows 500 searches a day for INR 49 per month or INR 490 per year

## Comparisons

- [RBAi Scholar vs Consensus](https://toolome.bio/compare/rbai-scholar-vs-consensus/)
- [RBAi Scholar vs Elicit](https://toolome.bio/compare/rbai-scholar-vs-elicit/)
- [RBAi Scholar vs PaperQA2](https://toolome.bio/compare/rbai-scholar-vs-paperqa2/)

---
HTML page: https://toolome.bio/tools/rbai-scholar/
JSON: https://toolome.bio/api/tools/rbai-scholar.json
All tools: https://toolome.bio/api/tools.json
