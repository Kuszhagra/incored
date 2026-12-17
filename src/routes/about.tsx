import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/content-page';
import { pages, pageHead } from '@/lib/site-content';
export const Route=createFileRoute('/about')({head:()=>pageHead(pages.about.eyebrow,pages.about.intro),component:Page});
function Page(){return <ContentPage kind="about"/>;}
