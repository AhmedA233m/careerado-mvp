export interface EmployerJob {
  id: string;

  company_id: number;

  title: string;

  description: string | null;

  requirements: string | null;

  location: string | null;

  employment_type: string;

  status: string;

  created_at: string;

  updated_at: string;
}


export interface EmployerJobPayload {

  title: string;

  description?: string | null;

  requirements?: string | null;

  location?: string | null;

  employment_type: string;

}