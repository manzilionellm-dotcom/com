import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';

const directory = 'aide-fire-tv';
export const comparisonPath = '/aide-fire-tv/choisir-un-lecteur-iptv-pour-fire-stick.html';
const robots = '<meta name="robots" content="index,follow">';

// These self-contained guides keep their public .html paths. The filesystem
// handler serves them after the existing redirect and withdrawal rules.
export async function fireTvPaths() {
  const files = (await readdir('static/' + directory)).filter(name => /^[a-z0-9-]+\.html$/.test(name)).sort();
  assert.equal(files.length, 40, 'Expected 40 Fire TV help pages');
  return files.map(name => '/' + directory + '/' + name);
}

export async function buildFireTvHelp({origin, preview, put, sitemapRows}) {
  const stylesheet = directory + '/guides.css';
  await put(stylesheet, await readFile('static/' + stylesheet));
  const entries = [];
  for (const path of await fireTvPaths()) {
    const original = await readFile('static' + path, 'utf8');
    const title = original.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = original.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert(title && description, 'Missing metadata for ' + path);
    const heading = title.length > 65 ? title.replace(/ \| Le Bureau des abonnements$/, '') : title;
    const compact = description.replace(/^Le Bureau des abonnements · /, '');
    const summary = compact.length <= 160 ? compact : compact.replace(/^.*?(?: — |\? )/, '');
    const navigation = original.includes('href="/dossiers"') ? original :
      original.replace('</main>', '</main><p class="wrap"><a href="/dossiers">Retour aux dossiers</a></p>');
    const source = navigation.replace('<summary>☰  Les 40 guides</summary>',
      '<summary>Sommaire des 40 guides</summary>').replace('<title>' + title + '</title>', '<title>' + heading + '</title>')
      .replace('name="description" content="' + description + '"', 'name="description" content="' + summary + '"');
    entries.push('- [' + heading + '](' + origin + path + ') — ' + summary);
    assert(source.includes('rel="canonical" href="' + origin + path + '"'), 'Invalid canonical for ' + path);
    assert(source.includes('rel="stylesheet" href="/' + stylesheet + '"'), 'Missing stylesheet for ' + path);
    assert(source.includes(robots), 'Check indexing policy for ' + path);
    const html = preview ? source.replace(robots, '<meta name="robots" content="noindex,nofollow">') : source;
    await put(path.slice(1), html);
    sitemapRows.push('<url><loc>' + origin + path + '</loc></url>');
  }
  return entries;
}
