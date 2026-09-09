export interface Application {
  id: string;

  job_id: string;

  job_title: string;

  company_name: string;

  location: string | null;

  employment_type: string;

  cover_letter: string | null;

  status: string;

  created_at: string;
}


export interface ApplicationPayload {
  cover_letter?: string;
}