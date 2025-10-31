export interface Publication {
  id: number;
  title: string;
  type: string;
  summary: string;
  file: string;
  downloadCount: number;
  createdAt: Date;
  updatedAt: Date;
}
