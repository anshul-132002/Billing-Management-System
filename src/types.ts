export type LineType = 'Single Line' | 'Double Line' | 'Square Line' | 'Four Line (Handwriting)' | 'None';

export type PageCount = '100' | '200' | '300' | '400' | '500' | 'N/A';

export interface BillingItem {
  id: string;
  name: string;
  pageCount: PageCount;
  lineType: LineType;
  rate: number;
  quantity: number;
  total: number;
}

export interface CustomerDetails {
  name: string;
  date: string;
  billNumber: string;
}

export type DiscountOption = 0 | 10 | 20 | 30 | 40;
