import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const c=JSON.parse(readFileSync('site.config.json','utf8'));
const html=readFileSync('dist/index.html','utf8');
assert(html.includes(c.cityForms.prepositional)&&html.includes('https://'+c.domain+'/'));
const title=html.match(/<title>([^<]+)<\/title>/)?.[1]??'';
assert(title.includes('Вершина')&&title.includes('Чисто')&&title.includes(c.cityForms.prepositional));
const {theme}=JSON.parse(readFileSync('site-theme.json','utf8'));
assert.ok(['standard-v1','newyear-v2'].includes(theme));
assert.deepEqual([...html.matchAll(/data-site-theme="([^"]+)"/g)].map(([,value])=>value),[theme]);
assert(!existsSync('dist/site-theme.json'),'Theme selector is build-only');
if(theme==='standard-v1'){
 assert(html.includes('lg:grid-cols-[1.1fr_1fr]')&&html.includes('aspect-[4/5]'),'Reference layout missing');
 assert(!html.includes('winter-bauble'));
 for(const w of [560,840]) assert(existsSync('dist/images/hero-chisto60-'+w+'.webp'));
}else{
 assert(html.includes('winter-spread')&&html.includes('winter-lights-right')&&html.includes('winter-bauble'));
 for(const w of [560,840,1120]) assert(existsSync('dist/images/newyear-living-room-'+w+'.webp'));
}
for(const file of ['CNAME','favicon.ico','robots.txt','sitemap.xml','privacy.html','site.webmanifest',c.heroPath,c.ogPath,'metrika.js'])assert(existsSync('dist/'+file),'Missing '+file);
assert.equal(readFileSync('dist/CNAME','utf8').trim(),c.domain);
for(const m of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)){
 const u=new URL(m[1],'https://'+c.domain+'/');
 if(u.hostname===c.domain&&/^\/(assets|images)\//.test(u.pathname))assert(existsSync('dist'+decodeURIComponent(u.pathname)),'Missing '+u.pathname);
}
let ld=0;
for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)){
 const obj=JSON.parse(m[1]);
 if(obj.hasOfferCatalog){assert.deepEqual(obj.hasOfferCatalog.itemListElement.map(x=>x.priceSpecification.price),c.rates);ld++;}
}
assert(ld>0,'Structured prices missing');
for(const f of ['robots.txt','sitemap.xml','privacy.html'])assert(readFileSync('dist/'+f,'utf8').includes(c.domain));
const metrika=readFileSync('dist/metrika.js','utf8');
assert.equal(Number(metrika.match(/var id = (\d+)/)?.[1]),c.metrikaId);
for(const goal of ['click_phone','click_max','click_telegram','click_whatsapp'])assert(metrika.includes(goal));
assert(!metrika.includes('calc_interaction'),'Calculator actions must not be sent as Metrika goals');
console.log('Release passed: configured city/SEO/structured prices/assets/layout/analytics code');
