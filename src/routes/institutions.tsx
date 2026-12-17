import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/content-page';
import { pages, pageHead } from '@/lib/site-content';
export const Route=createFileRoute('/institutions')({head:()=>pageHead(pages.institutions.eyebrow,pages.institutions.intro),component:Page});
function Page(){return <ContentPage kind="institutions"/>;}
