export interface Pricing {
  id: number;
  name: string;
  price: number;
  description: string;
  icon: string;
  features: string[];
  notIncluded: string[];
  popular: boolean;
}
