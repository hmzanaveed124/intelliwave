import {queryPosts,validPosts,renderIndex,renderArticle,sitemap,errorPage} from '../server/blog.js';
export default async function handler(req,res) {
  if (!['GET','HEAD'].includes(req.method)) return res.status(405).end();
  // The rewrite passes a controlled route parameter. Reject ambiguous arrays.
  const slug = req.query?.slug;
  const isSitemap = req.query?.format === 'sitemap';
  const send = (status,content,type='text/html; charset=utf-8') => {
    res.setHeader('Content-Type',type);
    res.setHeader('Cache-Control',status===200?'public, s-maxage=60, stale-while-revalidate=120':'no-store');
    res.setHeader('X-Content-Type-Options','nosniff');
    return res.status(status).send(req.method==='HEAD'?'':content);
  };
  try {
    if (isSitemap) return send(200,sitemap(await queryPosts()),'application/xml; charset=utf-8');
    if (slug !== undefined) {
      if(typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return send(404,errorPage(404));
      const [post, others] = await Promise.all([queryPosts(slug),queryPosts()]);
      return validPosts([post].filter(Boolean)).length ? send(200,renderArticle(post,others)) : send(404,errorPage(404));
    }
    return send(200,renderIndex(await queryPosts()));
  } catch (err) {
    console.error('Blog request failed:',err.message);
    if (isSitemap) return send(503,'Sitemap temporarily unavailable','text/plain; charset=utf-8');
    return send(503,errorPage(503));
  }
}
