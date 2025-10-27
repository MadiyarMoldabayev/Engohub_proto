export interface Resource {
  id: number;
  title: string;
  description: string;
  type: string;
  category: string;
  format: string;
  size: number;
  downloads: number;
  rating: number;
  tags: string[];
  featured: boolean;
  file: string;
}
