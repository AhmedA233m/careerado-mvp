export interface JobStats {

  total: number;

  published: number;

  draft: number;

}



export interface ApplicationStats {

  total: number;

  submitted: number;

  reviewing: number;

  accepted: number;

  rejected: number;

}



export interface RecentApplication {

  id: string;

  status:
    | "submitted"
    | "reviewing"
    | "accepted"
    | "rejected";

  created_at: string;

  job_title: string;

  candidate_name: string;

}



export interface EmployerDashboard {

  jobs: JobStats;

  applications: ApplicationStats;

  recent_applications: RecentApplication[];

}