export interface EmployerApplication {

  id: string;

  job_id: string;

  job_title: string;


  candidate_profile_id: number;


  candidate_name: string;

  candidate_email: string;


  candidate_headline: string | null;

  candidate_bio: string | null;

  candidate_location: string | null;


  skills: string[];


  education: {
    institution: string;
    degree: string;
    field_of_study: string | null;
    start_year: number | null;
    end_year: number | null;
  }[];


  work_experience: {
    company_name: string;
    role: string;
    description: string | null;
    start_date: string | null;
    end_date: string | null;
  }[];


  certifications: {
    name: string;
    issuer: string | null;
    issued_year: number | null;
  }[];



  resume_url: string | null;

  cover_letter: string | null;


  status:
    | "submitted"
    | "reviewing"
    | "accepted"
    | "rejected";


  created_at: string;

}