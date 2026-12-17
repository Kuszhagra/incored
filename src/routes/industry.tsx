import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/content-page';
import { pages, pageHead } from '@/lib/site-content';
export const Route=createFileRoute('/industry')({head:()=>pageHead(pages.industry.eyebrow,pages.industry.intro),component:Page});
function Page(){return <ContentPage kind="industry"/>;}
