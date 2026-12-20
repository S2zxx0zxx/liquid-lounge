// Publish only current AFTER 6 runtime files; never publish internal inventory or checkpoints.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const out = "_site";
const pages = ["index.html","menu.html","experience.html","drinks.html","gallery.html","events.html","reviews.html","reservation.html","contact.html","faq.html","404.html"];
const core = [...pages,"CNAME","LICENSE","robots.txt","sitemap.xml","manifest.json","sw.js","assets/css/main.css","assets/js/main.js","config/app.js","assets/images/logo.svg"];
const catalogue = JSON.parse(fs.readFileSync("docs/after6/menu-v2.json","utf8"));const menu = [...new Set([...catalogue.items.map(x=>x.asset).filter(Boolean),...pages.flatMap(p=>[...fs.readFileSync(p,"utf8").matchAll(/assets\/images\/menu\/[\w-]+\.webp/g)].map(m=>m[0]))])];
const gallery = Array.from({length:7},(_,i)=>"assets/images/gallery-"+(i+1)+".webp");
const home = fs.readdirSync("assets/images/home").filter(x=>x.endsWith(".webp")).map(x=>"assets/images/home/"+x);
const files = new Set([...core,...menu,...gallery,...home]);
for(const p of pages) {
 const html=fs.readFileSync(p,"utf8");
 assert(!/the liquid lounge|hero-bg\.webp/i.test(html),p+": legacy runtime");
 for(const m of html.matchAll(/(?:src|srcset|href)="\/?(assets\/[^"\s?]+|config\/[^"\s?]+)"/g)) assert(files.has(m[1]),p+": unpublished "+m[1]);
}
assert.equal(fs.readFileSync("CNAME","utf8").trim(),"theliquidlounge.in");
fs.rmSync(out,{recursive:true,force:true});
for(const file of files){assert(fs.statSync(file).isFile());const dest=path.join(out,file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(file,dest)}
fs.writeFileSync(path.join(out,".nojekyll"),"");
assert(!fs.existsSync(path.join(out,"docs")));
assert(!fs.existsSync(path.join(out,"assets/images/hero-bg.webp")));
console.log("AFTER 6 release artifact:",files.size+1,"files; active menu assets, 7 gallery images,",home.length,"home images");
