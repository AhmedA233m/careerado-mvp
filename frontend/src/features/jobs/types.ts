export interface Job {
  id: string;

  title: string;

  company_name: string;

  description?: string | null;

  requirements?: string | null;

  location?: string | null;

  employment_type: string;

  created_at: string;
}