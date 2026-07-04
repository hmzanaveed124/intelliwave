import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import NotFound from '@/pages/NotFound';
import { InsightArticle } from '@/pages/insights/InsightArticle';
import { InsightCategory } from '@/pages/insights/InsightCategory';
import { articlesBySlug, categoriesBySlug } from '@/data/insights';

// Category and article pages share the /insights/:slug space, so we resolve the
// slug against categories first, then articles, before falling back to 404.
export default function InsightDetail() {
  const { slug } = useParams<{ slug: string }>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const category = slug ? categoriesBySlug.get(slug) : undefined;
  if (category) {
    return <InsightCategory category={category} />;
  }

  const article = slug ? articlesBySlug.get(slug) : undefined;
  if (article) {
    return <InsightArticle article={article} />;
  }

  return <NotFound />;
}
