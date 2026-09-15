import {
  apiRequest,
} from "../../services/api";


import type {
  Skill,
  Education,
  WorkExperience,
  Certification,
} from "./types";




// ============================
// Skills
// ============================


export function getSkills(
  token: string,
) {

  return apiRequest<Skill[]>(
    "/candidate/profile/skills",
    {
      token,
    },
  );

}



export function createSkill(
  token: string,
  name: string,
) {

  return apiRequest<Skill>(
    "/candidate/profile/skills",
    {
      method: "POST",
      token,
      body: {
        name,
      },
    },
  );

}



export function deleteSkill(
  token: string,
  id: number,
) {

  return apiRequest(
    `/candidate/profile/skills/${id}`,
    {
      method: "DELETE",
      token,
    },
  );

}





// ============================
// Education
// ============================


export function getEducation(
  token: string,
) {

  return apiRequest<Education[]>(
    "/candidate/profile/education",
    {
      token,
    },
  );

}



export function createEducation(
  token: string,
  data: {
    institution: string;
    degree: string;
    field_of_study?: string;
    start_year?: number;
    end_year?: number;
  },
) {

  return apiRequest<Education>(
    "/candidate/profile/education",
    {
      method: "POST",
      token,
      body:data,
    },
  );

}



export function deleteEducation(
  token:string,
  id:number,
){

  return apiRequest(
    `/candidate/profile/education/${id}`,
    {
      method:"DELETE",
      token,
    },
  );

}






// ============================
// Work Experience
// ============================


export function getWorkExperience(
  token:string,
){

  return apiRequest<WorkExperience[]>(
    "/candidate/profile/work-experience",
    {
      token,
    },
  );

}



export function createWorkExperience(
  token:string,
  data:{
    company_name:string;
    role:string;
    description?:string;
    start_date?:string;
    end_date?:string;
  },
){

  return apiRequest<WorkExperience>(
    "/candidate/profile/work-experience",
    {
      method:"POST",
      token,
      body:data,
    },
  );

}



export function deleteWorkExperience(
  token:string,
  id:number,
){

  return apiRequest(
    `/candidate/profile/work-experience/${id}`,
    {
      method:"DELETE",
      token,
    },
  );

}







// ============================
// Certifications
// ============================


export function getCertifications(
  token:string,
){

  return apiRequest<Certification[]>(
    "/candidate/profile/certifications",
    {
      token,
    },
  );

}



export function createCertification(
  token:string,
  data:{
    name:string;
    issuer?:string;
    issued_year?:number;
  },
){

  return apiRequest<Certification>(
    "/candidate/profile/certifications",
    {
      method:"POST",
      token,
      body:data,
    },
  );

}



export function deleteCertification(
  token:string,
  id:number,
){

  return apiRequest(
    `/candidate/profile/certifications/${id}`,
    {
      method:"DELETE",
      token,
    },
  );

}