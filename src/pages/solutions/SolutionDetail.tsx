import { useParams } from 'react-router-dom';
import { DetailPage } from '@/components/DetailPage';
import NotFound from '@/pages/NotFound';
import { solutions, solutionsBySlug } from '@/data/catalog';

export default function SolutionDetail() {
  const { slug } = useParams<{ slug: string }>();
  const entry = slug ? solutionsBySlug.get(slug) : undefined;

  if (!entry) {
    return <NotFound />;
  }

  const related = solutions
    .filter((solution) => solution.slug !== entry.slug)
    .slice(0, 3)
    .map((solution) => ({ label: solution.title, href: `/solutions/${solution.slug}` }));

  return <DetailPage entry={entry} related={related} />;
}
