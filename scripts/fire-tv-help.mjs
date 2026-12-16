import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';

const directory = 'aide-fire-tv';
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
  for (const path of await fireTvPaths()) {
    const source = await readFile('static' + path, 'utf8');
    assert(source.includes('rel="canonical" href="' + origin + path + '"'), 'Invalid canonical for ' + path);
    assert(source.includes('rel="stylesheet" href="/' + stylesheet + '"'), 'Missing stylesheet for ' + path);
    assert(source.includes(robots), 'Check indexing policy for ' + path);
    const html = preview ? source.replace(robots, '<meta name="robots" content="noindex,nofollow">') : source;
    await put(path.slice(1), html);
    sitemapRows.push('<url><loc>' + origin + path + '</loc></url>');
  }
}
