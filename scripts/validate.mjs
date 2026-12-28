import {internalLinks, crawl} from './navigation.mjs';
import {comparisonPath, fireTvPaths} from './fire-tv-help.mjs';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
const base='.vercel/output/static/';
const read = p=>readFile(base+p,'utf8');
const site=JSON.parse(await readFile('content/site.json','utf8'));
const routes=JSON.parse(await readFile('.vercel/output/config.json','utf8')).routes;
const withdrawn=JSON.parse(await readFile('content/withdrawn.json','utf8'));
const xml=await read('sitemap.xml');
assert.equal(gunzipSync(await readFile(base+'sitemap.xml.gz')).toString(),xml);
const sitemap=new Set(Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1]));
const all=site.editions.flatMap(e=>e.pages);
const paths=new Set(all.map(p=>p.path));
assert.equal(paths.size,all.length);
const fireTvHelp = await fireTvPaths();
assert.equal(sitemap.size, all.length + fireTvHelp.length);
for (const path of fireTvHelp) {
  assert(!paths.has(path) && !withdrawn.includes(path), 'Conflicting Fire TV path: ' + path);
  assert(sitemap.has(site.origin + path), 'Missing Fire TV guide in sitemap: ' + path);
  assert((await read(path.slice(1))).includes('rel="canonical" href="' + site.origin + path + '"'), path);
}
const targets = new Set([...paths, ...fireTvHelp]);
const graphLinks = new Map();
for (const path of targets) {
  const file = path === '/' ? 'index.html' : path.slice(1) + (paths.has(path) ? '.html' : '');
  const links = internalLinks(await read(file), path, site.origin, targets, routes);
  if (!paths.has(path)) assert(links.has('/dossiers'), 'Missing return link: ' + path);
  graphLinks.set(path, links);
}
for (const start of ['/', '/dossiers']) {
  console.log(crawl(graphLinks, start, fireTvHelp, sitemap, site.origin));
}
for (const guide of fireTvHelp) {
  if (guide !== comparisonPath) assert(graphLinks.get(comparisonPath).has(guide), guide);
}
const image=await readFile(base+'bureau.png');
assert.equal(image.toString('hex',0,8),'89504e470d0a1a0a');
assert.equal(image.readUInt32BE(16),1200);
assert.equal(image.readUInt32BE(20),630);
const titles=new Set(), metas=new Set();
const names=/\b(?:sky sports|tnt sports|espn|dazn|premier league|champions league|bundesliga|laliga|ekstraklasa|aggregateRating|m3u8?)\b|canal\+/i;
for(const edition of site.editions) {
 for(const [idx,p] of edition.pages.entries()) {
  const html=await read(p.path==='/'?'index.html':p.path.slice(1)+'.html');
  assert(!names.test(html),p.path);
  const visible=html.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,' ');
  assert(!/\b(?:paypal|stripe|visa|mastercard|interac|klarna|swish|bitcoin|blik|virement|prélèvement|przelew|kryptowaluty)\b|credit card|debit card|carte bancaire|apple pay|google pay/i.test(visible),p.path);
  const contacts=[...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(m=>m[1]);
  assert(contacts.includes('https://wa.me/447307410512'),p.path);
  assert(!contacts.some(u=>/https?:\/\/(?:checkout[.]|(?:www[.])?(?:paypal|stripe|t[.]me)[./])/.test(u)||(u.includes('wa.me/')&&u!=='https://wa.me/447307410512')),p.path);
  assert(html.includes('lang="'+edition.lang+'"'));
  assert.equal((html.match(/<h1>/g)||[]).length,1);
  assert(!titles.has(p.title)&&p.title.length<60&&p.title.trim(),p.title); titles.add(p.title);
  assert(!metas.has(p.description)&&p.description.length<155&&p.description.trim(),p.description); metas.add(p.description);
  assert(p.lead.split(/\s+/).length<=50);
  const canonical=site.origin+p.path;
  assert(html.includes('rel="canonical" href="'+canonical+'"'));
  assert(sitemap.has(canonical));
  assert(xml.includes('<loc>'+canonical+'</loc><lastmod>'+p.updated+'</lastmod>'));
  assert(html.includes('<time datetime="'+p.updated+'">'));
  const route=routes.find(r=>r.src&&!r.continue&&!r.has&&new RegExp(r.src).test(p.path));
  assert.equal(route?.dest,p.path==='/'?'/index.html':p.path+'.html');
  if(site.editions.length>1)for(const e of site.editions)assert(html.includes('hreflang="'+e.lang+'"')&&html.includes(site.origin+e.pages[idx].path+'"'));
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  assert(html.includes('property="og:url" content="'+canonical+'"'));
  for(const key of ['property="og:image','name="twitter:image']){
    assert(html.includes(key+'" content="'+site.origin+'/bureau.png"'));
    assert(html.includes(key+':alt" content="Le Bureau'));
  }
  assert(graph.some(n=>n['@id']===canonical+'#page' && n.name===p.title));
  const article=graph.find(item=>item['@type']==='Article');
  if (article) assert.equal(article.dateModified,p.updated);
  const faq=graph.find(item=>item['@type']==='FAQPage');assert.equal(faq.mainEntity[0].name,p.question);
  assert(html.includes('<h3>')&&html.includes('id="faq"'));
 }
}
for(const path of withdrawn){
 assert(!paths.has(path),'Conflict: '+path);
 const hit=routes.find(r=>r.src&&!r.continue&&!r.has&&new RegExp(r.src).test(path));
 assert.equal(hit?.status,410,path);
}
const robots=await read('robots.txt');
for(const agent of ['Googlebot','Bingbot','OAI-SearchBot','ChatGPT-User','PerplexityBot','Claude-SearchBot','Claude-User','Perplexity-User'])assert(robots.includes('User-agent: '+agent+'\n'));
assert.equal((await read(site.indexNowKey+'.txt')).trim(),site.indexNowKey);
assert((await read('llms.txt')).includes(site.origin));
if (process.env.VERCEL_ENV !== 'preview') {
  const full = await read('llms-full.txt');
  assert.notEqual(full, await read('llms.txt'));
  const links = Array.from(full.matchAll(/\]\((https:[^)]+)\)/g), m=>m[1]);
  assert.deepEqual(links.sort(), [...sitemap].sort());
}
console.log('Passed editorial, routing, structured-data, sitemap, language and crawler checks on '+all.length+' pages.');
