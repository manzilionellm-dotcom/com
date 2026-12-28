import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {comparisonPath, fireTvPaths} from './fire-tv-help.mjs';
import {crawl, internalLinks} from './navigation.mjs';

const {origin, editions} = JSON.parse(await readFile('content/site.json', 'utf8'));
const targets = new Set([...await fireTvPaths(), ...editions.flatMap(e => e.pages.map(p => p.path))]);
const retired = [{src:'^/$', status:410, has:[{type:'query', key:'lang', value:'pl'}]}];

for (const [start, file] of [['/', 'index.html'], ['/dossiers', 'dossiers.html']]) {
  const html = await readFile('.vercel/output/static/' + file, 'utf8');
  const link = 'href="' + comparisonPath + '"';
  const inspect = copy => internalLinks(copy, start, origin, targets, retired);
  test(start + ' sans lien direct, même avec une balise dans un script', () => {
    const copy = html.replace(link, '') + '<script type="application/json">"<a ' + link + '>"</script>';
    const graph = new Map([...targets].map(path => [path, new Set()]));
    graph.set(start, inspect(copy));
    assert.throws(() => crawl(graph, start, [comparisonPath], new Set(), origin), /Missing direct/);
  });
  test(start + ' avec une cible fictive', () => {
    for (const prefix of ['./', origin + '/']) {
      const copy = html.replace(link, 'href="' + prefix + 'aide-fire-tv/inexistant.html"');
      assert.throws(() => inspect(copy), /Unknown link/);
    }
  });
  test(start + ' avec une ancienne URL en 410 simulée', () => {
    assert.throws(() => inspect(html.replace(link, 'href="/?lang=pl"')), /Retired link/);
  });
}
