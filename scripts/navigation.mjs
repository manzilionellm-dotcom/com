import assert from 'node:assert/strict';
import {parse} from 'parse5';
import {comparisonPath} from './fire-tv-help.mjs';

export function internalLinks(html, source, origin, targets, routes) {
  const links = new Set();
  function visit(node) {
    if (node.tagName === 'a' && node.namespaceURI === 'http://www.w3.org/1999/xhtml') {
      const href = node.attrs.find(a => a.name === 'href')?.value;
      if (href !== undefined) {
        const url = new URL(href, origin + source);
        if (url.origin === origin) {
          const path = url.pathname;
          assert(targets.has(path), `Unknown link: ${source} → ${href}`);
          const retired = routes.some(rule => rule.status === 410 &&
            new RegExp(rule.src).test(path) &&
            (rule.has ?? []).every(h => url.searchParams.get(h.key) === h.value));
          assert(!retired, `Retired link: ${source} → ${href}`);
          links.add(path);
        }
      }
    }
    for (const child of node.childNodes ?? []) visit(child);
  }
  visit(parse(html));
  return links;
}

export function crawl(graph, start, guides, sitemap, origin) {
  const depth = new Map([[start, 0]]);
  const queue = [start];
  for (const path of queue) {
    for (const next of graph.get(path)) {
      if (depth.has(next)) continue;
      depth.set(next, depth.get(path) + 1);
      queue.push(next);
    }
  }
  assert.equal(depth.get(comparisonPath), 1, 'Missing direct comparison link from ' + start);
  for (const guide of guides) assert(depth.get(guide) <= 2, start + ' → ' + guide);
  assert.deepEqual(new Set(queue.map(path => origin + path)), sitemap);
  return `${start} · ${queue.length}/${sitemap.size} pages · ${guides.length} guides · profondeur maximale ${Math.max(...depth.values())}`;
}
