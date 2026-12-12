/* Toolome WebMCP tools (https://webmachinelearning.github.io/webmcp). Registers read-only tools for
 * AI agents through document.modelContext (navigator.modelContext on older Chrome builds). Adds no UI.
 * Loaded on demand by a small inline loader only when the browser exposes WebMCP.
 * Data: same-origin /api/*.json. Docs: /api/ */
(function () {
  'use strict';
  var mc = document.modelContext || (typeof navigator !== 'undefined' && navigator.modelContext);
  if (!mc || typeof mc.registerTool !== 'function' || window.__toolomeWebMCP) return;
  window.__toolomeWebMCP = true;
  var ORIGIN = location.origin, cache = {};
  function getJson(p) {
    if (!cache[p]) cache[p] = fetch(ORIGIN + p, { headers: { Accept: 'application/json' } }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status + ' for ' + p); return r.json();
    }).catch(function (e) { delete cache[p]; throw e; });
    return cache[p];
  }
  var COMMERCIAL_OK = { permissive: 1, copyleft: 1, proprietary: 1 };
  var CLASSES = ['permissive', 'copyleft', 'proprietary', 'non-commercial', 'mixed', 'unknown'];
  function rel(r) { return r.dates.released || r.dates.firstReleased || null; }
  function summary(r) {
    return { slug: r.slug, name: r.name, category: r.category, description: r.description, license: r.license, licenseClass: r.licenseClass,
      commercialUse: r.commercialUse, pricing: r.pricing, released: rel(r), toolome: r.links.toolome, website: r.links.website, code: r.links.code,
      paperDoi: r.links.paperDoi, paper: r.links.paper };
  }
  function tokens(q) { return String(q || '').toLowerCase().split(/[^a-z0-9+.-]+/).filter(Boolean); }
  function score(r, toks) {
    var name = r.name.toLowerCase(), desc = r.description.toLowerCase(), cat = (r.categoryName + ' ' + r.category).toLowerCase();
    var tags = r.tags.map(function (t) { return t.toLowerCase(); }), total = 0;
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i], s = 0;
      if (name === t || r.slug === t) s += 100; else if (name.indexOf(t) >= 0 || r.slug.indexOf(t) >= 0) s += 20;
      if (tags.indexOf(t) >= 0) s += 8; else if (tags.some(function (g) { return g.indexOf(t) >= 0; })) s += 4;
      if (desc.indexOf(t) >= 0) s += 3;
      if (cat.indexOf(t) >= 0) s += 1;
      if (!s) return 0;
      total += s;
    }
    return total;
  }
  function inCat(r, c) { return r.category === c || r.alsoIn.indexOf(c) >= 0; }
  function clamp(v, lo, hi, d) { v = Math.floor(Number(v)); return isFinite(v) && v > 0 ? Math.max(lo, Math.min(hi, v)) : d; }

  var RO = { readOnlyHint: true };
  var tools = [
    { name: 'search_tools', title: 'Search Toolome',
      description: 'Search the Toolome directory of hand-verified AI tools for biology (single-cell, spatial omics, protein design, genomics, drug discovery, imaging, CRISPR and more). Matches the query against name, tags, description and category; all query words must match. Returns compact records with license, commercial-use class, code and paper (DOI) links. Use get_tool for the full record.',
      inputSchema: { type: 'object', properties: {
        query: { type: 'string', description: 'Free-text query, e.g. "spatial deconvolution" or "binder design". Omit to list by filters only.' },
        category: { type: 'string', description: 'Category id from list_categories, e.g. "protein" or "single-cell".' },
        license_class: { type: 'string', enum: CLASSES, description: 'Toolome license class.' },
        commercial_ok: { type: 'boolean', description: 'true: permissive, copyleft or proprietary (commercial use allowed or by vendor license). false: non-commercial, mixed or unknown terms.' },
        limit: { type: 'integer', minimum: 1, maximum: 50, description: 'Max results (default 10).' } } },
      annotations: RO,
      execute: function (a) {
        a = a || {};
        return getJson('/api/tools.json').then(function (j) {
          var toks = tokens(a.query), out = [];
          j.tools.forEach(function (r) {
            if (a.category && !inCat(r, a.category)) return;
            if (a.license_class && r.licenseClass !== a.license_class) return;
            if (typeof a.commercial_ok === 'boolean' && !!COMMERCIAL_OK[r.licenseClass] !== a.commercial_ok) return;
            var s = toks.length ? score(r, toks) : 1; if (s) out.push([s, r]);
          });
          out.sort(function (x, y) { return y[0] - x[0] || (rel(y[1]) || '').localeCompare(rel(x[1]) || '') || x[1].name.localeCompare(y[1].name); });
          var n = clamp(a.limit, 1, 50, 10);
          return { dataVersion: j.dataVersion, total: out.length, returned: Math.min(n, out.length), results: out.slice(0, n).map(function (x) { return summary(x[1]); }) };
        });
      } },
    { name: 'get_tool', title: 'Get a Toolome tool',
      description: 'Get the full Toolome record for one tool by slug: description, tags, category, license (code and weights when they differ), commercial-use class, pricing, website, GitHub repository, paper URL and DOI, dates, GitHub stars and category-specific specs.',
      inputSchema: { type: 'object', properties: { slug: { type: 'string', pattern: '^[a-z0-9][a-z0-9-]*$', description: 'Tool slug, e.g. "scgpt" (from search_tools results).' } }, required: ['slug'] },
      annotations: RO,
      execute: function (a) {
        var slug = a && a.slug;
        if (typeof slug !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) return Promise.reject(new Error('slug must match ^[a-z0-9][a-z0-9-]*$'));
        return getJson('/api/tools/' + slug + '.json').then(function (j) { return j.tool; }, function () { throw new Error('No tool with slug "' + slug + '". Use search_tools to find slugs.'); });
      } },
    { name: 'list_categories', title: 'List Toolome categories',
      description: 'List Toolome categories with id, name, description and tool count. Category ids are used by the category filter of search_tools and recent_tools.',
      inputSchema: { type: 'object', properties: {} }, annotations: RO,
      execute: function () {
        return getJson('/api/categories.json').then(function (j) {
          return { dataVersion: j.dataVersion, categories: j.categories.map(function (c) { return { id: c.id, name: c.name, description: c.description, count: c.count, toolome: c.links.toolome }; }) };
        });
      } },
    { name: 'recent_tools', title: 'Recently released tools',
      description: 'List tools whose release date (or first public date) falls in the last N days, newest first.',
      inputSchema: { type: 'object', properties: {
        days: { type: 'integer', minimum: 1, maximum: 365, description: 'Window in days (default 14).' },
        category: { type: 'string', description: 'Category id from list_categories.' },
        limit: { type: 'integer', minimum: 1, maximum: 100, description: 'Max results (default 30).' } } },
      annotations: RO,
      execute: function (a) {
        a = a || {};
        return getJson('/api/tools.json').then(function (j) {
          var d = clamp(a.days, 1, 365, 14), now = new Date(), to = now.toISOString().slice(0, 10), from = new Date(now.getTime() - d * 864e5).toISOString().slice(0, 10);
          var l = j.tools.filter(function (r) { var x = rel(r); return x && x >= from && x <= to && (!a.category || inCat(r, a.category)); })
            .sort(function (x, y) { return rel(y).localeCompare(rel(x)) || x.name.localeCompare(y.name); });
          return { dataVersion: j.dataVersion, from: from, to: to, total: l.length, results: l.slice(0, clamp(a.limit, 1, 100, 30)).map(summary) };
        });
      } },
  ];
  var ac = typeof AbortController === 'function' ? new AbortController() : null;
  tools.forEach(function (t) {
    try {
      var p = ac ? mc.registerTool(t, { signal: ac.signal }) : mc.registerTool(t);
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) { /* unsupported shape or duplicate name: ignore, never surface errors to the page */ }
  });
})();
