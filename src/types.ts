export type PageId =
  | 'home'
  | 'counselling'
  | 'upskilling'
  | 'internships'
  | 'digital'
  | 'placements';

export interface ConsultationContext {
  title: string;
  subtitle: string;
  defaultCategory?: string;
  sourcePage: PageId;
}
