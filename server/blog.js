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
function picture(img, width, lazy = true) {
  const url = imageUrl(img,width);
  if (!url) return '';
  const dimensions = new URL(img.url).pathname.match(/-(\d+)x(\d+)\.[a-z0-9]+$/i);
  const maxWidth = Math.min(width, dimensions ? Number(dimensions[1]) : width);
  const candidates = [...new Set([480, 640, 960, 1200, 1600, 2000].filter(w => w < maxWidth).concat(maxWidth))];
  const srcset = candidates.map(w => imageUrl(img,w)+' '+w+'w').join(', ');
  const sizes = lazy ? '(min-width: 1150px) 1102px, calc(100vw - 48px)' : '(min-width: 898px) 850px, calc(100vw - 48px)';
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
const css = ' *{box-sizing:border-box}body{margin:0;background:#ececea;color:#242422;font-family:Arial,sans-serif;line-height:1.65}a{color:#b32915;text-underline-offset:4px}a:focus-visible{outline:3px solid #b32915;outline-offset:4px}header{max-width:1500px;margin:18px auto;padding:16px 25px;border-radius:22px;border:1px solid #ddd;background:white;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}header a{text-decoration:none;color:#242422}header nav{display:flex;flex-wrap:wrap;gap:20px}header .brand{font-weight:700;font-size:21px}main,footer{max-width:1150px;margin:auto;padding:48px 24px}h1,h2,h3{font-family:Georgia,serif;line-height:1.12;font-weight:400;letter-spacing:-.03em}h1{font-size:clamp(2.5rem,6vw,4.8rem);max-width:900px;margin:18px 0}h2{font-size:2.2rem}h3{font-size:1.65rem}p{margin:0 0 1.2em}.lead{font-size:1.25rem;color:#53534f;max-width:760px}.meta{font-size:.9rem;color:#595954}.category{font-size:.8rem;font-weight:700;color:#b32915;text-transform:uppercase;letter-spacing:.09em}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,275px),1fr));gap:18px;margin:32px 0}.card{border:1px solid #d9d9d5;border-radius:20px;background:#f7f6f3;overflow:hidden;display:flex;flex-direction:column}.card>div{padding:22px}.card h2{font-size:1.65rem;margin:12px 0}.card h2 a{color:inherit;text-decoration:none}.card h2 a:hover{text-decoration:underline}.card figure{margin:0}.card img{aspect-ratio:16/9;object-fit:cover}.article{max-width:850px;margin:auto}.prose{font-size:1.12rem;margin-top:35px;overflow-wrap:anywhere}.prose h2{margin:1.6em 0 .5em}.prose h3{margin:1.4em 0 .5em}.prose li{margin:.4em 0}.prose blockquote{border-left:4px solid #e72b0d;margin:24px 0;padding:8px 22px;color:#555}.article figure{margin:28px 0}img{display:block;width:100%;height:auto;border-radius:14px}figcaption{text-align:center;font-size:.85rem;color:#666;margin-top:8px}.cta{margin:40px 0;padding:30px;background:#242422;color:white;border-radius:22px}.cta h2{margin-top:0}.button{background:#c52e17;color:white;border-radius:10px;display:inline-block;padding:12px 20px;text-decoration:none}footer{border-top:1px solid #ccc;color:#555;padding-top:25px}footer nav{display:flex;flex-wrap:wrap;gap:18px}.sr{position:absolute;left:-9999px}.sr:focus{position:static}';
function shell({title,description,path='/blog',image,type='website',data,body,noindex=false}) {
  const canonical = SITE+path; const t=title.includes('Intelliwave')?title:title+' | Intelliwave';
  const json = JSON.stringify(data || {}).replace(/</g,'\\u003c');
  return '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(t)+'</title><meta name="description" content="'+esc(description)+'"><link rel="canonical" href="'+esc(canonical)+'"><meta name="robots" content="'+(noindex?'noindex,follow':'index,follow,max-image-preview:large')+'"><meta property="og:type" content="'+type+'"><meta property="og:title" content="'+esc(t)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+esc(canonical)+'"><meta property="og:site_name" content="Intelliwave"><meta name="twitter:card" content="summary_large_image">'+(image?'<meta property="og:image" content="'+esc(image)+'"><meta name="twitter:image" content="'+esc(image)+'">':'')+'<script type="application/ld+json">'+json+'</script><style>'+css+'</style></head><body><a class="sr" href="#content">Skip to content</a><header><a class="brand" href="/">Intelliwave</a><nav aria-label="Main navigation"><a href="/#services">Services</a><a href="/solutions">Solutions</a><a href="/pricing">Pricing</a><a href="/blog" aria-current="page">Blog</a></nav><a class="button" href="/#contact">Discuss your workflow</a></header><main id="content">'+body+'</main><footer><nav><a href="/">Home</a><a href="/insights">Earlier insights</a><a href="/legal/privacy">Privacy</a><a href="mailto:contact@intelliwave.co">Contact</a></nav><p>© '+new Date().getFullYear()+' Intelliwave</p></footer></body></html>';
}
export function validPosts(posts) {
  return (Array.isArray(posts)?posts:[]).filter(p => p && slugRx.test(p.slug || '') && p.title && p.publishedAt && Date.parse(p.publishedAt)<=Date.now());
}
function card(p) {
  return '<article class="card">'+picture(p.heroImage,2200)+'<div><span class="category">'+esc(p.category?.title || 'Managed AI')+'</span><h2><a href="/blog/'+esc(p.slug)+'">'+esc(p.title)+'</a></h2><p>'+esc(p.excerpt)+'</p><time class="meta" datetime="'+esc(p.publishedAt)+'">'+esc(date(p.publishedAt))+'</time></div></article>';
}
export function renderIndex(posts) {
  posts=validPosts(posts);
  const description='Practical AI guides for UK businesses: enquiry handling, follow-ups, administration and knowledge workflows.';
  return shell({title:'Managed AI blog',description,data:{'@context':'https://schema.org','@type':'Blog',name:'Intelliwave Blog',url:SITE+'/blog',blogPost:posts.map(p=>({'@type':'BlogPosting',headline:p.title,url:SITE+'/blog/'+p.slug,datePublished:p.publishedAt}))},body:'<p class="category">Intelliwave journal</p><h1>Practical AI for the way businesses work.</h1><p class="lead">'+esc(description)+'</p>'+(posts.length?'<div class="grid">'+posts.map(card).join('')+'</div>':'<p>New articles will be available here shortly.</p>')+'<p><a href="/insights">Explore our earlier wealth technology insights</a></p>'});
}
export function renderArticle(p, others = []) {
  const image=imageUrl(p.ogImage || p.heroImage);
  const source=safeHref(p.sourceUrl);
  const description=p.seoDescription || p.excerpt;
  const related=validPosts(others).filter(x=>x.slug!==p.slug && x.category?.slug===p.category?.slug).slice(0,3);
  const path='/blog/'+p.slug;
  return shell({title:p.seoTitle || p.title, description,path,image,type:'article',data:{'@context':'https://schema.org','@type':'BlogPosting',headline:p.title,description:p.excerpt,datePublished:p.publishedAt,dateModified:p.updatedAt || p.publishedAt,mainEntityOfPage:SITE+path,author:{'@type':'Organization',name:p.author?.name || 'Intelliwave'},publisher:{'@type':'Organization',name:'Intelliwave',url:SITE},...(image?{image}: {})},body:'<article class="article"><a href="/blog">← All articles</a><p class="category" style="margin-top:26px">'+esc(p.category?.title || 'Managed AI')+'</p><h1>'+esc(p.title)+'</h1><p class="lead">'+esc(p.excerpt)+'</p><p class="meta">'+esc(p.author?.name||'Intelliwave')+' · <time datetime="'+esc(p.publishedAt)+'">'+esc(date(p.publishedAt))+'</time></p>'+picture(p.heroImage,2200,false)+'<div class="prose">'+renderBody(p.body)+'</div>'+(source?'<p>Primary source: <a href="'+esc(source)+'">'+esc(p.sourceLabel || p.sourceUrl)+'</a></p>':'')+(p.disclaimer?'<p class="meta">'+esc(p.disclaimer)+'</p>':'')+'<section class="cta"><h2>Could AI remove friction from your workflow?</h2><p>We build, run and improve managed AI workflows for UK businesses.</p><a class="button" href="/#contact">Discuss your workflow</a></section></article>'+(related.length?'<h2>Related articles</h2><div class="grid">'+related.map(card).join('')+'</div>':'')});
}
export function sitemap(posts) {
  return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+SITE+'/blog</loc></url>'+validPosts(posts).map(p=>'<url><loc>'+SITE+'/blog/'+esc(p.slug)+'</loc><lastmod>'+esc(p.updatedAt || p.publishedAt)+'</lastmod></url>').join('')+'</urlset>';
}
export function errorPage(status) {
  const missing=status===404;
  return shell({title:missing?'Article not found':'Blog temporarily unavailable',description:'Intelliwave blog',noindex:true,body:'<h1>'+(missing?'Article not found':'Blog temporarily unavailable')+'</h1><p><a href="/blog">Back to the blog</a></p>'});
}
