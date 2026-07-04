import { useParams } from 'react-router-dom';
import { DetailPage } from '@/components/DetailPage';
import NotFound from '@/pages/NotFound';
import { services, servicesBySlug } from '@/data/catalog';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const entry = slug ? servicesBySlug.get(slug) : undefined;

  if (!entry) {
    return <NotFound />;
  }

  const related = services
    .filter((service) => service.slug !== entry.slug)
    .slice(0, 3)
    .map((service) => ({ label: service.title, href: `/services/${service.slug}` }));

  return <DetailPage entry={entry} related={related} />;
}
