import {
  useEffect,
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";


import {
  useAuth,
} from "../features/auth/AuthContext";


import {
  getProfile,
  createProfile,
  updateProfile,
} from "../features/profile/api";


import type {
  CandidateProfile,
} from "../features/profile/types";


import {
  uploadResume,
} from "../features/resumes/api";


import {
  getErrorMessage,
} from "../utils/error";


import {
  getSkills,
  createSkill,
  deleteSkill,

  getEducation,
  createEducation,
  deleteEducation,

  getWorkExperience,
  createWorkExperience,
  deleteWorkExperience,

  getCertifications,
  createCertification,
  deleteCertification,

} from "../features/candidateDetails/api";


import type {
  Skill,
  Education,
  WorkExperience,
  Certification,
} from "../features/candidateDetails/types";


import ProfileHeader from "../components/profile/ProfileHeader";

import ProfileSection from "../components/profile/ProfileSection";

import ResumeSection from "../components/profile/ResumeSection";

import SkillsSection from "../components/profile/SkillsSection";

import EducationSection from "../components/profile/EducationSection";

import WorkExperienceSection from "../components/profile/WorkExperienceSection";

import CertificationSection from "../components/profile/CertificationSection";

import PageContainer from "../components/layout/PageContainer";

import LoadingState from "../components/ui/LoadingState";

import Button from "../components/ui/Button";

import Toast from "../components/ui/Toast";







export default function CandidateProfilePage() {


  const {
    token,
  } = useAuth();




  const [
    profile,
    setProfile,
  ] = useState<CandidateProfile | null>(null);



  const [
    headline,
    setHeadline,
  ] = useState("");



  const [
    bio,
    setBio,
  ] = useState("");



  const [
    location,
    setLocation,
  ] = useState("");



  const [
    loading,
    setLoading,
  ] = useState(true);



  const [
    message,
    setMessage,
  ] = useState("");



  const [
    error,
    setError,
  ] = useState("");



  const [
    uploadingResume,
    setUploadingResume,
  ] = useState(false);





  const [
    skills,
    setSkills,
  ] = useState<Skill[]>([]);



  const [
    education,
    setEducation,
  ] = useState<Education[]>([]);



  const [
    workExperience,
    setWorkExperience,
  ] = useState<WorkExperience[]>([]);



  const [
    certifications,
    setCertifications,
  ] = useState<Certification[]>([]);





  const [
    skillName,
    setSkillName,
  ] = useState("");



  const [
    educationForm,
    setEducationForm,
  ] = useState({
    institution: "",
    degree: "",
    field_of_study: "",
    start_year: "",
    end_year: "",
  });



  const [
    experienceForm,
    setExperienceForm,
  ] = useState({
    company_name: "",
    role: "",
    description: "",
  });



  const [
    certificationForm,
    setCertificationForm,
  ] = useState({
    name: "",
    issuer: "",
    issued_year: "",
  });



  useEffect(() => {


    async function loadProfile() {


      if (!token) {
        return;
      }



      try {


        const data =
          await getProfile(
            token,
          );



        setProfile(data);



        setHeadline(
          data.headline || "",
        );


        setBio(
          data.bio || "",
        );


        setLocation(
          data.location || "",
        );



        setSkills(
          await getSkills(token),
        );


        setEducation(
          await getEducation(token),
        );


        setWorkExperience(
          await getWorkExperience(token),
        );


        setCertifications(
          await getCertifications(token),
        );



      } catch(error) {


        setError(
          getErrorMessage(error),
        );


      } finally {


        setLoading(false);


      }


    }



    loadProfile();



  }, [token]);

  async function handleSubmit(
    event: FormEvent,
  ) {

    event.preventDefault();


    if (!token) {
      return;
    }


    setError("");
    setMessage("");



    const payload = {
      headline,
      bio,
      location,
    };



    try {


      const data =
        profile
          ? await updateProfile(
              token,
              payload,
            )
          : await createProfile(
              token,
              payload,
            );



      setProfile(data);


      setMessage(
        "Profile saved successfully",
      );



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }


  async function handleResumeUpload(
    event: ChangeEvent<HTMLInputElement>,
  ) {


    const file =
      event.target.files?.[0];



    if (!file || !token) {
      return;
    }


    setError("");
    setMessage("");



    try {


      setUploadingResume(true);



      const updatedProfile =
        await uploadResume(
          token,
          file,
        );



      setProfile(
        updatedProfile,
      );


      setMessage(
        "Resume uploaded successfully",
      );



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    } finally {


      setUploadingResume(false);


    }


  }


  async function handleAddSkill() {


    if (!token || !skillName.trim()) {
      return;
    }



    try {


      const skill =
        await createSkill(
          token,
          skillName,
        );



      setSkills([
        skill,
        ...skills,
      ]);



      setSkillName("");



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }


  async function handleDeleteSkill(
    id:number,
  ) {


    if (!token) {
      return;
    }



    try {


      await deleteSkill(
        token,
        id,
      );



      setSkills(
        skills.filter(
          item =>
            item.id !== id,
        ),
      );



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }


  async function handleAddEducation() {


    if (!token) {
      return;
    }



    try {


      const created =
        await createEducation(
          token,
          {
            institution:
              educationForm.institution,

            degree:
              educationForm.degree,

            field_of_study:
              educationForm.field_of_study || undefined,

            start_year:
              educationForm.start_year
                ? Number(educationForm.start_year)
                : undefined,

            end_year:
              educationForm.end_year
                ? Number(educationForm.end_year)
                : undefined,
          },
        );



      setEducation([
        created,
        ...education,
      ]);



      setEducationForm({
        institution:"",
        degree:"",
        field_of_study:"",
        start_year:"",
        end_year:"",
      });



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }


  async function handleDeleteEducation(
    id:number,
  ) {


    if (!token) {
      return;
    }



    try {


      await deleteEducation(
        token,
        id,
      );



      setEducation(
        education.filter(
          item =>
            item.id !== id,
        ),
      );



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }

  async function handleAddExperience() {


    if (!token) {
      return;
    }



    try {


      const created =
        await createWorkExperience(
          token,
          experienceForm,
        );



      setWorkExperience([
        created,
        ...workExperience,
      ]);



      setExperienceForm({
        company_name:"",
        role:"",
        description:"",
      });



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }


  async function handleDeleteExperience(
    id:number,
  ) {


    if (!token) {
      return;
    }



    try {


      await deleteWorkExperience(
        token,
        id,
      );



      setWorkExperience(
        workExperience.filter(
          item =>
            item.id !== id,
        ),
      );



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }







  async function handleAddCertification() {


    if (!token) {
      return;
    }



    try {


      const created =
        await createCertification(
          token,
          {
            name:
              certificationForm.name,

            issuer:
              certificationForm.issuer || undefined,

            issued_year:
              certificationForm.issued_year
                ? Number(certificationForm.issued_year)
                : undefined,
          },
        );



      setCertifications([
        created,
        ...certifications,
      ]);



      setCertificationForm({
        name:"",
        issuer:"",
        issued_year:"",
      });



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }







  async function handleDeleteCertification(
    id:number,
  ) {


    if (!token) {
      return;
    }



    try {


      await deleteCertification(
        token,
        id,
      );



      setCertifications(
        certifications.filter(
          item =>
            item.id !== id,
        ),
      );



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }






  if (loading) {

    return (

      <PageContainer>

        <LoadingState
          message="Loading profile..."
        />

      </PageContainer>

    );

  }







  return (

    <PageContainer>


      <div
        className="
          max-w-7xl
          mx-auto
          space-y-8
        "
      >


        {/* Header */}

        <section
          className="
            flex
            flex-col
            justify-between
            gap-5
            sm:flex-row
            sm:items-end
          "
        >


          <div>


            <p
              className="
                text-sm
                font-semibold
                text-blue-700
              "
            >
              Professional Profile
            </p>


            <h1
              className="
                mt-2
                text-4xl
                font-bold
                tracking-tight
                text-gray-900
              "
            >
              My Profile
            </h1>


            <p
              className="
                mt-2
                max-w-xl
                text-gray-600
              "
            >
              Build your professional profile to improve your job opportunities.
            </p>


          </div>



          <Button
            className="
              bg-blue-600
              hover:bg-blue-700
            "
          >

            Preview Profile

          </Button>



        </section>





        {/* Profile Header */}

        <ProfileHeader

          profile={profile}

          skillsCount={skills.length}

          educationCount={education.length}

          experienceCount={workExperience.length}

          certificationCount={certifications.length}

        />






        <div
          className="
            grid
            gap-6
            lg:grid-cols-[1.4fr_0.8fr]
          "
        >




          {/* Main Column */}


          <div
            className="
              space-y-6
            "
          >



            <ProfileSection

              title="Personal Information"

            >


              <form

                onSubmit={handleSubmit}

                className="
                  space-y-5
                "

              >



                <div>


                  <label

                    className="
                      block
                      text-sm
                      font-semibold
                      text-gray-700
                      mb-2
                    "

                  >

                    Professional Headline

                  </label>



                  <input

                    value={headline}

                    onChange={(e)=>
                      setHeadline(
                        e.target.value
                      )
                    }

                    placeholder="Product Designer, Software Engineer..."

                    className="
                      w-full
                      rounded-xl
                      border
                      border-gray-200
                      bg-white
                      px-4
                      py-3
                      text-sm
                      outline-none
                      transition
                      focus:border-blue-500
                      focus:ring-4
                      focus:ring-blue-100
                    "

                  />



                </div>





                <div>


                  <label

                  className="
                  block
                  text-sm
                  font-semibold
                  text-gray-700
                  mb-2
                  "

                  >

                  About You

                  </label>



                  <textarea

                    value={bio}

                    onChange={(e)=>
                      setBio(
                        e.target.value
                      )
                    }

                    placeholder="Tell employers about yourself..."

                    rows={5}

                    className="
                      w-full
                      rounded-xl
                      border
                      border-gray-200
                      bg-white
                      px-4
                      py-3
                      text-sm
                      outline-none
                      resize-none
                      transition
                      focus:border-blue-500
                      focus:ring-4
                      focus:ring-blue-100
                    "

                  />



                </div>





                <div>


                  <label

                    className="
                      block
                      text-sm
                      font-semibold
                      text-gray-700
                      mb-2
                    "

                  >

                    Location

                  </label>



                  <input

                    value={location}

                    onChange={(e)=>
                      setLocation(
                        e.target.value
                      )
                    }

                    placeholder="City, Country"

                    className="
                      w-full
                      rounded-xl
                      border
                      border-gray-200
                      bg-white
                      px-4
                      py-3
                      text-sm
                      outline-none
                      transition
                      focus:border-blue-500
                      focus:ring-4
                      focus:ring-blue-100
                    "

                  />



                </div>





                <Button

                  type="submit"

                  className="
                    bg-blue-600
                    hover:bg-blue-700
                    px-8
                  "

                >

                  Save Profile

                </Button>



              </form>



            </ProfileSection>






            <WorkExperienceSection

              workExperience={workExperience}

              experienceForm={experienceForm}

              setExperienceForm={setExperienceForm}

              onAddExperience={handleAddExperience}

              onDeleteExperience={handleDeleteExperience}

            />






            <EducationSection

              education={education}

              educationForm={educationForm}

              setEducationForm={setEducationForm}

              onAddEducation={handleAddEducation}

              onDeleteEducation={handleDeleteEducation}

            />





          </div>








          {/* Sidebar */}


          <aside

            className="
              space-y-6
            "

          >


            <ResumeSection

              resumeUrl={
              profile?.resume_url ?? null
              }

              uploading={
              uploadingResume
              }

              onUpload={
              handleResumeUpload
              }

            />





            <SkillsSection

              skills={skills}

              skillName={skillName}

              setSkillName={setSkillName}

              onAddSkill={handleAddSkill}

              onDeleteSkill={handleDeleteSkill}

            />







            <CertificationSection

              certifications={certifications}

              certificationForm={certificationForm}

              setCertificationForm={setCertificationForm}

              onAddCertification={handleAddCertification}

              onDeleteCertification={handleDeleteCertification}

            />





          </aside>



        </div>







        {
          error && (

            <Toast

              message={error}

              type="error"

            />

          )

        }





        {
          message && (

            <Toast

              message={message}

              type="success"

            />

          )

        }





      </div>



    </PageContainer>


  );


}