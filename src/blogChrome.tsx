import { createRoot } from 'react-dom/client';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import './index.css';

// The content and SEO of the blog are server-rendered. Mount the exact shared
// application navigation and footer to keep the site's menus and contact form
// in sync with all other pages.
const navigation = document.getElementById('blog-navigation');
const footer = document.getElementById('blog-footer');
if (navigation) createRoot(navigation).render(<><Navigation /><Toaster /></>);
if (footer) createRoot(footer).render(<Footer />);
