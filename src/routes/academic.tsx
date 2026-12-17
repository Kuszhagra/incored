import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/content-page';
import { pages, pageHead } from '@/lib/site-content';
export const Route=createFileRoute('/academic')({head:()=>pageHead(pages.academic.eyebrow,pages.academic.intro),component:Page});
function Page(){return <ContentPage kind="academic"/>;}
