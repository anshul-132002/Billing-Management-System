export type LineType = 'Single Line' | 'Double Line' | 'Square Line' | 'Four Line (Handwriting)' | 'None';

export type PageCount = '100' | '200' | '300' | '400' | '500' | 'N/A';

export type ItemCategory = 'Copies' | 'Books';

export type SchoolName = 'Vatsalya' | 'Royal School';

export type SchoolClass = 
  | 'Nursery' | 'KG-I' | 'KG-II' 
  | '1st' | '2nd' | '3rd' | '4th' | '5th' 
  | '6th' | '7th' | '8th' | '9th' | '10th' 
  | '11th' | '12th';

export interface BillingItem {
  id: string;
  category: ItemCategory;
  name: string;
  pageCount?: PageCount;
  lineType?: LineType;
  schoolName?: SchoolName;
  className?: SchoolClass;
  rate: number;
  quantity: number;
  itemDiscount?: number;
  total: number;
}

export interface CustomerDetails {
  name: string;
  date: string;
  billNumber: string;
}

export type DiscountOption = 0 | 10 | 20 | 30 | 40;
