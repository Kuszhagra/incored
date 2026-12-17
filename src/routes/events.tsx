import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/content-page';
import { pages, pageHead } from '@/lib/site-content';
export const Route=createFileRoute('/events')({head:()=>pageHead(pages.events.eyebrow,pages.events.intro),component:Page});
function Page(){return <ContentPage kind="events"/>;}
