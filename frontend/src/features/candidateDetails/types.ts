export interface Skill {
  id: number;
  name: string;
  created_at: string;
}


export interface Education {
  id: number;
  institution: string;
  degree: string;
  field_of_study: string | null;
  start_year: number | null;
  end_year: number | null;
  created_at: string;
}


export interface WorkExperience {
  id: number;
  company_name: string;
  role: string;
  description: string | null;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
}


export interface Certification {
  id: number;
  name: string;
  issuer: string | null;
  issued_year: number | null;
  created_at: string;
}