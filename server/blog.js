const SITE = 'https://www.intelliwave.co';
const slugRx = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const published = '_type == "post" && !(_id in path("drafts.**")) && defined(slug.current) && defined(publishedAt) && publishedAt <= now()';
const fields = '_id,title,"slug":slug.current,excerpt,publishedAt,updatedAt,featured,tags,seoTitle,seoDescription,sourceUrl,sourceLabel,disclaimer,author->{name,role},category->{title,"slug":slug.current},heroImage{alt,caption,crop,hotspot,"url":asset->url},ogImage{alt,"url":asset->url}';
export async function queryPosts(slug, env = process.env, fetcher = fetch) {
  const project = env.SANITY_PROJECT_ID || 'y84t9ngo';
  const dataset = env.SANITY_DATASET || 'production';
  if (!project || !/^[a-z0-9]+$/.test(project) || !/^[a-z0-9_-]+$/.test(dataset)) throw new Error('CMS not configured');
  // Do not point this at ComplyVault's content lake.
  if (project === '2997lgct') throw new Error('Use a distinct Intelliwave project');
  const url = new URL('https://' + project + '.api.sanity.io/v2025-02-19/data/query/' + dataset);
  url.searchParams.set('perspective', 'published');
  url.searchParams.set('returnQuery', 'false');
  url.searchParams.set('query', slug
    ? '*[' + published + ' && slug.current == $slug][0]{' + fields + ',body[]{...,_type == "image" => {"url":asset->url}}}'
    : '*[' + published + ']|order(featured desc,publishedAt desc){' + fields + '}');
  if (slug) url.searchParams.set('$slug', JSON.stringify(slug));
  const result = await fetcher(url, {signal: AbortSignal.timeout(8000)});
  if (!result.ok) throw new Error('CMS query failed');
  return (await result.json()).result;
}
export const esc = (str = '') => String(str ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function safeHref(raw) {
  if (typeof raw !== 'string' || /[\u0000-\u001f\u007f\\]/.test(raw)) return '';
  if (raw.startsWith('/') && !raw.startsWith('//')) return raw;
  try { const u = new URL(raw); return ['https:','http:','mailto:','tel:'].includes(u.protocol) ? u.href : ''; } catch { return ''; }
}
export function imageUrl(image, width = 1200) {
  try {
    const u = new URL(image?.url);
    if (u.protocol !== 'https:' || u.hostname !== 'cdn.sanity.io' || !u.pathname.startsWith('/images/')) return '';
    u.searchParams.set('w', String(width)); u.searchParams.set('auto','format'); u.searchParams.set('q','90'); u.searchParams.set('fit','max');
    return u.href;
  } catch { return ''; }
}
function picture(img, width, lazy = true, customSizes) {
  const url = imageUrl(img,width);
  if (!url) return '';
  const dimensions = new URL(img.url).pathname.match(/-(\d+)x(\d+)\.[a-z0-9]+$/i);
  const maxWidth = Math.min(width, dimensions ? Number(dimensions[1]) : width);
  const candidates = [...new Set([480, 640, 960, 1200, 1600, 2000].filter(w => w < maxWidth).concat(maxWidth))];
  const srcset = candidates.map(w => imageUrl(img,w)+' '+w+'w').join(', ');
  const sizes = customSizes || '(min-width: 980px) 900px, calc(100vw - 40px)';
  return '<figure><img src="'+esc(imageUrl(img,maxWidth))+'" srcset="'+esc(srcset)+'" sizes="'+esc(sizes)+'" alt="'+esc(img.alt || '')+'" '+(lazy?'loading="lazy"':'fetchpriority="high"')+' decoding="async">'+(img.caption?'<figcaption>'+esc(img.caption)+'</figcaption>':'')+'</figure>';
}
function inline(block) {
  return (block.children || []).map(span => {
    let content = esc(span.text).replace(/\n/g,'<br>');
    for (const mark of span.marks || []) {
      if (mark === 'strong' || mark === 'em') content = '<'+mark+'>'+content+'</'+mark+'>';
      else {
        const def = (block.markDefs || []).find(m => m._key === mark && m._type === 'link');
        const href = safeHref(def?.href);
        if (href) content = '<a href="'+esc(href)+'"'+(def.blank?' target="_blank" rel="noopener noreferrer"':'')+'>'+content+'</a>';
      }
    }
    return content;
  }).join('');
}
export function renderBody(blocks = []) {
  let html = '', list = '';
  const close = () => { if(list) { html += '</'+list+'>'; list = ''; } };
  for (const block of blocks || []) {
    if (block._type === 'block' && ['bullet','number'].includes(block.listItem)) {
      const tag = block.listItem === 'number' ? 'ol' : 'ul';
      if (list !== tag) { close(); html += '<'+tag+'>'; list=tag; }
      html += '<li>'+inline(block)+'</li>'; continue;
    }
    close();
    if (block._type === 'image') html += picture(block,1000);
    else if (block._type === 'block') {
      const tag = ['h2','h3','blockquote'].includes(block.style) ? block.style : 'p';
      html += '<'+tag+'>'+inline(block)+'</'+tag+'>';
    }
  }
  close(); return html;
}
const date = value => { const d = new Date(value); return Number.isNaN(+d)?'':d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}); };
const css = "body{margin:0;background:#ececea;color:#20201f;font-family:Inter,\"IBM Plex Sans\",system-ui,sans-serif;line-height:1.65}.blog-content{max-width:1500px;margin:0 auto;padding:48px 40px 28px}.blog-content a{color:#c52e17;text-underline-offset:4px}.blog-content a:focus-visible{outline:2px solid #e72b0d;outline-offset:4px}.blog-content h1,.blog-content h2,.blog-content h3{font-family:\"Iowan Old Style\",\"Palatino Linotype\",Palatino,Baskerville,\"Times New Roman\",serif;line-height:1.12;font-weight:400;letter-spacing:-.035em}.blog-content h1{font-size:clamp(2.6rem,5.4vw,5rem);max-width:1000px;margin:18px 0}.blog-content h2{font-size:clamp(1.8rem,3vw,2.7rem)}.blog-content h3{font-size:1.65rem}.blog-content p{margin:0 0 1.2em}.blog-content .lead{font-size:1.15rem;line-height:1.8;color:rgba(0,0,0,.58);max-width:780px}.blog-content .meta{font-size:.88rem;color:rgba(0,0,0,.49)}.blog-content .category{font-size:.72rem;font-weight:600;color:#b32915;text-transform:uppercase;letter-spacing:.15em}.blog-content .breadcrumb{display:flex;gap:9px;align-items:center;margin-bottom:28px;color:rgba(0,0,0,.52);font-size:.84rem}.blog-content .breadcrumb a{color:inherit;text-decoration:none}.blog-content .breadcrumb a:hover{color:#e72b0d}.blog-content .blog-hero{padding:8px 0 22px}.blog-content .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:22px;margin:32px 0}.blog-content .card{border:1px solid rgba(0,0,0,.08);border-radius:22px;background:#f7f6f3;overflow:hidden;display:flex;flex-direction:column}.blog-content .card>div{padding:26px}.blog-content .card h2{font-size:1.75rem;margin:12px 0}.blog-content .card h2 a{color:inherit;text-decoration:none}.blog-content .card h2 a:hover{color:#be301a}.blog-content .card figure{margin:0;overflow:hidden}.blog-content .card img{aspect-ratio:16/9;object-fit:cover;border-radius:0}.blog-content .card .read-more{display:inline-flex;gap:8px;align-items:center;text-decoration:none;font-weight:500;margin-top:16px}.blog-content .featured-card{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);align-items:stretch;margin:16px 0 36px;min-height:320px}.blog-content .featured-card figure img{width:100%;height:100%;min-height:300px;object-fit:cover}.blog-content .featured-card>div{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:clamp(26px,4vw,60px)}.blog-content .featured-card h2{font-size:clamp(2rem,3.2vw,3.3rem)}.blog-content .article{max-width:900px;margin:0 auto}.blog-content .article h1{font-size:clamp(2.55rem,5vw,4.35rem)}.blog-content .prose{font-size:1.08rem;margin-top:35px;overflow-wrap:anywhere;line-height:1.8}.blog-content .prose h2{margin:1.6em 0 .5em}.blog-content .prose h3{margin:1.4em 0 .5em}.blog-content .prose ol,.blog-content .prose ul{padding-left:1.6em;margin:0 0 1.3em}.blog-content .prose ol{list-style:decimal}.blog-content .prose ul{list-style:disc}.blog-content .prose li{margin:.4em 0}.blog-content .prose blockquote{border-left:4px solid #e72b0d;margin:24px 0;padding:8px 22px;color:#555}.blog-content .article figure{margin:28px 0}.blog-content img{display:block;width:100%;height:auto;border-radius:20px}.blog-content figcaption{text-align:center;font-size:.85rem;color:#666;margin-top:8px}.blog-content .cta{margin:40px 0;padding:34px;background:#242422;color:white;border-radius:22px}.blog-content .cta h2{margin-top:0}.blog-content .button,.blog-fallback-header .button{background:#e72b0d;color:white;border-radius:12px;display:inline-block;padding:13px 21px;text-decoration:none;font-weight:500}.blog-content .button:hover,.blog-fallback-header .button:hover{background:#c52e17}.blog-skip{position:absolute;left:-9999px}.blog-skip:focus{position:fixed;left:12px;top:12px;z-index:100;background:white;padding:12px}.blog-chrome-header{position:sticky;top:0;z-index:50}.blog-fallback-header{margin:24px 40px 0;padding:14px 28px;min-height:79px;background:rgba(255,255,255,.92);border:1px solid rgba(0,0,0,.05);border-radius:22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:15px;box-shadow:0 10px 35px rgba(27,27,25,.05)}.blog-fallback-header .brand{display:flex;gap:12px;align-items:center;font-weight:500;font-size:18px;text-decoration:none;color:#242422}.blog-fallback-header .brand img{width:36px;height:36px}.blog-fallback-header nav,.blog-fallback-footer nav{display:flex;flex-wrap:wrap;gap:22px;font-size:15px}.blog-fallback-header nav a,.blog-fallback-footer a{color:#575754;text-decoration:none}.blog-fallback-header nav a:hover,.blog-fallback-footer a:hover{color:#e72b0d}.blog-fallback-footer{margin:0 40px;padding:40px 0 24px;border-top:1px solid rgba(0,0,0,.1);font-size:.84rem;color:#575754}.blog-fallback-footer p{margin:24px 0 0}@media(max-width:800px){.blog-content{padding:27px 20px}.blog-content .featured-card{grid-template-columns:1fr;min-height:0}.blog-content .featured-card figure img{min-height:0;height:auto;aspect-ratio:16/9}.blog-content .featured-card>div,.blog-content .card>div{padding:24px}.blog-content .grid{grid-template-columns:1fr}.blog-fallback-header{margin:16px 16px 0;padding:13px 18px}.blog-fallback-header nav{gap:12px}.blog-fallback-header .button{display:none}.blog-fallback-footer{margin:0 20px}}";
function shell({title,description,path='/blog',image,type='website',data,body,noindex=false}) {
  const canonical = SITE+path; const t=title.includes('Intelliwave')?title:title+' | Intelliwave';
  const json = JSON.stringify(data || {}).replace(/</g,'\\u003c');
  return '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(t)+'</title><meta name="description" content="'+esc(description)+'"><link rel="canonical" href="'+esc(canonical)+'"><meta name="robots" content="'+(noindex?'noindex,follow':'index,follow,max-image-preview:large')+'"><meta property="og:type" content="'+type+'"><meta property="og:title" content="'+esc(t)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+esc(canonical)+'"><meta property="og:site_name" content="Intelliwave"><meta name="twitter:card" content="summary_large_image">'+(image?'<meta property="og:image" content="'+esc(image)+'"><meta name="twitter:image" content="'+esc(image)+'">':'')+'<script type="application/ld+json">'+json+'</script><link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2"><meta name="theme-color" content="#e72b0d"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/blog-ui/chrome.css"><style>'+css+'</style></head><body class="min-h-screen bg-[#ececea] text-[#20201f]"><a class="blog-skip" href="#content">Skip to content</a><div id="blog-navigation" class="blog-chrome-header"><header class="blog-fallback-header"><a class="brand" href="/"><img src="/favicon.svg?v=2" alt="">Intelliwave</a><nav aria-label="Primary navigation"><a href="/#services">Services</a><a href="/solutions">Solutions</a><a href="/#approach">Approach</a><a href="/pricing">How we charge</a><a href="/#about">About</a><a href="/blog" aria-current="page">Blog</a></nav><a class="button" href="/#contact">Discuss your workflow</a></header></div><main class="blog-content" id="content">'+body+'</main><div id="blog-footer"><footer class="blog-fallback-footer"><nav><a href="/">Home</a><a href="/#services">Services</a><a href="/#approach">Approach</a><a href="/#about">About</a><a href="/blog">Blog</a><a href="/legal/privacy">Privacy</a><a href="/legal/terms">Terms</a><a href="/legal/security">Security</a><a href="/accessibility">Accessibility</a><a href="mailto:contact@intelliwave.co">Contact</a></nav><p>© '+new Date().getFullYear()+' Intelliwave. All rights reserved.</p></footer></div><script type="module" src="/blog-ui/chrome.js"></script></body></html>';
}
export function validPosts(posts) {
  return (Array.isArray(posts)?posts:[]).filter(p => p && slugRx.test(p.slug || '') && p.title && p.publishedAt && Date.parse(p.publishedAt)<=Date.now());
}
function card(p, featured = false) {
  const href='/blog/'+esc(p.slug);
  return '<article class="card'+(featured?' featured-card':'')+'">'+picture(p.heroImage,2200,!featured,featured?'(min-width: 1500px) 800px, (min-width: 801px) 56vw, calc(100vw - 40px)':'(min-width: 1500px) 470px, (min-width: 801px) 33vw, calc(100vw - 40px)')+'<div><span class="category">'+esc(p.category?.title || 'Managed AI')+'</span><h2><a href="'+href+'">'+esc(p.title)+'</a></h2><p>'+esc(p.excerpt)+'</p><time class="meta" datetime="'+esc(p.publishedAt)+'">'+esc(date(p.publishedAt))+'</time><a class="read-more" href="'+href+'">Read article <span aria-hidden="true">→</span></a></div></article>';
}
export function renderIndex(posts) {
  posts=validPosts(posts);
  const selected=posts.find(p=>p.featured) || posts[0]; const remainder=posts.filter(p=>p._id!==selected?._id || p.slug!==selected?.slug);
  const description='Practical AI guides for UK businesses: enquiry handling, follow-ups, administration and knowledge workflows.';
  return shell({title:'Managed AI blog',description,data:{'@context':'https://schema.org','@type':'Blog',name:'Intelliwave Blog',url:SITE+'/blog',blogPost:posts.map(p=>({'@type':'BlogPosting',headline:p.title,url:SITE+'/blog/'+p.slug,datePublished:p.publishedAt}))},body:'<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Blog</span></nav><section class="blog-hero"><p class="category">Intelliwave blog</p><h1>Practical AI for the way businesses work.</h1><p class="lead">'+esc(description)+'</p></section>'+(selected?card(selected,true):'<p>New articles will be available here shortly.</p>')+(remainder.length?'<h2>Latest articles</h2><div class="grid">'+remainder.map(p=>card(p)).join('')+'</div>':'')+'<p><a href="/insights">Explore our earlier wealth technology insights</a></p>'});
}
export function renderArticle(p, others = []) {
  const image=imageUrl(p.ogImage || p.heroImage);
  const source=safeHref(p.sourceUrl);
  const description=p.seoDescription || p.excerpt;
  const related=validPosts(others).filter(x=>x.slug!==p.slug && x.category?.slug===p.category?.slug).slice(0,3);
  const path='/blog/'+p.slug;
  return shell({title:p.seoTitle || p.title, description,path,image,type:'article',data:{'@context':'https://schema.org','@type':'BlogPosting',headline:p.title,description:p.excerpt,datePublished:p.publishedAt,dateModified:p.updatedAt || p.publishedAt,mainEntityOfPage:SITE+path,author:{'@type':'Organization',name:p.author?.name || 'Intelliwave'},publisher:{'@type':'Organization',name:'Intelliwave',url:SITE},...(image?{image}: {})},body:'<article class="article"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/blog">Blog</a><span aria-hidden="true">/</span><span aria-current="page">Article</span></nav><p class="category" style="margin-top:26px">'+esc(p.category?.title || 'Managed AI')+'</p><h1>'+esc(p.title)+'</h1><p class="lead">'+esc(p.excerpt)+'</p><p class="meta">'+esc(p.author?.name||'Intelliwave')+' · <time datetime="'+esc(p.publishedAt)+'">'+esc(date(p.publishedAt))+'</time></p>'+picture(p.heroImage,2200,false)+'<div class="prose">'+renderBody(p.body)+'</div>'+(source?'<p>Primary source: <a href="'+esc(source)+'">'+esc(p.sourceLabel || p.sourceUrl)+'</a></p>':'')+(p.disclaimer?'<p class="meta">'+esc(p.disclaimer)+'</p>':'')+'<section class="cta"><h2>Could AI remove friction from your workflow?</h2><p>We build, run and improve managed AI workflows for UK businesses.</p><a class="button" href="/#contact">Discuss your workflow</a></section></article>'+(related.length?'<h2>Related articles</h2><div class="grid">'+related.map(p=>card(p)).join('')+'</div>':'')});
}
export function sitemap(posts) {
  return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+SITE+'/blog</loc></url>'+validPosts(posts).map(p=>'<url><loc>'+SITE+'/blog/'+esc(p.slug)+'</loc><lastmod>'+esc(p.updatedAt || p.publishedAt)+'</lastmod></url>').join('')+'</urlset>';
}
export function errorPage(status) {
  const missing=status===404;
  return shell({title:missing?'Article not found':'Blog temporarily unavailable',description:'Intelliwave blog',noindex:true,body:'<h1>'+(missing?'Article not found':'Blog temporarily unavailable')+'</h1><p><a href="/blog">Back to the blog</a></p>'});
}
