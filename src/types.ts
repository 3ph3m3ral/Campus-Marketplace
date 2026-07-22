export type Category = 'Books' | 'Cycles' | 'Electronics' | 'Other';

export type Condition = 'Like New' | 'Good' | 'Fair';

export interface Listing {
  id: string;
  name: string;
  category: Category;
  price: number; // in rupees ₹
  condition: Condition;
  description: string;
  imageUrl: string;
  sellerName: string;
  sellerLocation: string;
  sellerContact: string;
  postedAt: string;
  isNew?: boolean; // flag for rise-in entry animation
}

export interface NewListingFormData {
  name: string;
  category: Category;
  price: string;
  condition: Condition;
  description: string;
  imageUrl: string;
}
