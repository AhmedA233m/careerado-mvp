export interface Company {
  id: number;
  owner_id: string;
  name: string;
  description: string | null;
  industry: string | null;
  location: string | null;
  created_at: string;
  updated_at: string;
}

export interface CompanyPayload {
  name: string;
  description?: string | null;
  industry?: string | null;
  location?: string | null;
}