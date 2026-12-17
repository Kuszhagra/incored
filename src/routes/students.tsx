import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/content-page';
import { pages, pageHead } from '@/lib/site-content';
export const Route=createFileRoute('/students')({head:()=>pageHead(pages.students.eyebrow,pages.students.intro),component:Page});
function Page(){return <ContentPage kind="students"/>;}
