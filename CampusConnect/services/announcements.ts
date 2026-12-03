import type { Announcement } from '../types/announcement';

export const announcements: Announcement[] = [
  {
    id: 'a1',
    title: 'Enrollment reminders',
    category: 'Academic',
    read: false,
    details: "Review the registrar's enrollment schedule and complete registration on time.",
  },
  {
    id: 'a2',
    title: 'Campus orientation',
    category: 'Events',
    read: true,
    details: 'New students can find orientation activities and campus tours in the event program.',
  },
  {
    id: 'a3',
    title: 'Library schedule',
    category: 'Notice',
    read: false,
    details: "Check the library's posted schedule for current opening hours and service updates.",
  },
  {
    id: 'a4',
    title: 'Career fair registration',
    category: 'Events',
    read: false,
    details: 'Register to meet employers and learn about internship and career opportunities.',
  },
  {
    id: 'a5',
    title: 'Wellness center hours',
    category: 'Notice',
    read: true,
    details: 'The campus wellness center provides support during its posted service hours.',
  },
];
