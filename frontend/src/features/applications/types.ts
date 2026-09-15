export interface Application {

  id: string;

  job_id: string;

  job_title: string;

  company_name: string;

  location: string | null;

  employment_type: string;

  resume_url: string | null;

  cover_letter: string | null;

  status:
    | "submitted"
    | "reviewing"
    | "accepted"
    | "rejected";

  created_at: string;

}



export interface ApplicationPayload {

  cover_letter?: string;

}