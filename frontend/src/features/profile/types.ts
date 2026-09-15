export interface CandidateProfile {
  id: number;
  user_id: string;

  headline: string | null;
  bio: string | null;
  location: string | null;
  profile_image: string | null;
  resume_url: string | null;
  resume_key: string | null;

  created_at: string;
  updated_at: string;
}


export interface CandidateProfilePayload {
  headline?: string;
  bio?: string;
  location?: string;
  profile_image?: string;
}