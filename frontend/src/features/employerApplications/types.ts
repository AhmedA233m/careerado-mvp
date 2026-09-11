export interface EmployerApplication {

  id: string;

  job_id: string;

  job_title: string;


  candidate_profile_id: number;

  candidate_name: string;

  candidate_email: string;


  cover_letter: string | null;


  status:
    | "submitted"
    | "reviewing"
    | "accepted"
    | "rejected";


  created_at: string;

}