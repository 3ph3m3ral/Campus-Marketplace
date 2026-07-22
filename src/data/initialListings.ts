import { Listing } from '../types';

export const INITIAL_LISTINGS: Listing[] = [
  {
    id: 'listing-1',
    name: 'Data Structures & Algorithms Made Easy (Java 5th Ed)',
    category: 'Books',
    price: 450,
    condition: 'Good',
    description: 'Essential textbook for CS201 & placement prep. Lightly annotated with pencil on Trees & Graph chapters. Includes handwritten quick-revision sheet.',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Aarav Sharma',
    sellerLocation: 'Hostel 3, Room 214',
    sellerContact: '+91 98765 43210',
    postedAt: '15 mins ago'
  },
  {
    id: 'listing-2',
    name: 'Firefox Target 21-Speed Hybrid Bicycle with Cable Lock',
    category: 'Cycles',
    price: 3200,
    condition: 'Good',
    description: 'Dual disc brakes, front suspension, smooth Shimano gear shifters. Serviced last month at Campus Cycle Repair. Includes heavy-duty combination lock and gel seat cushion.',
    imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Rohan Verma',
    sellerLocation: 'Hostel 5 • Mech Dept',
    sellerContact: '+91 98765 12345',
    postedAt: '2 hours ago'
  },
  {
    id: 'listing-3',
    name: 'Casio FX-991EX ClassWiz Scientific Calculator',
    category: 'Electronics',
    price: 850,
    condition: 'Like New',
    description: 'Allowed in all university end-sem exams. High-resolution LCD display, dual solar and battery power. Comes with original protective slide-on hard case.',
    imageUrl: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Ananya Patel',
    sellerLocation: 'Girls Hostel 2, Block B',
    sellerContact: '+91 98765 67890',
    postedAt: 'Yesterday'
  }
];

export const CATEGORY_ICONS: Record<string, string> = {
  Books: '📚',
  Cycles: '🚲',
  Electronics: '⚡',
  Other: '🎒'
};

export const CATEGORY_PLACEHOLDERS: Record<string, string> = {
  Books: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
  Cycles: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80',
  Electronics: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80',
  Other: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
};
