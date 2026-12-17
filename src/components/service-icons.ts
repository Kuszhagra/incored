import { BookOpen, BriefcaseBusiness, CalendarDays, Factory, GraduationCap, HeartHandshake, Megaphone, Rocket, type LucideIcon } from 'lucide-react';

/** One icon per service, in the same order as `services` in site-content. */
export const serviceIcons: readonly LucideIcon[] = [GraduationCap, Megaphone, BriefcaseBusiness, Factory, CalendarDays, BookOpen, Rocket, HeartHandshake];
export const serviceIcon = (index: number): LucideIcon => serviceIcons[index] ?? GraduationCap;
