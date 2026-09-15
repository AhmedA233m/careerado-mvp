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

      <p>
        Loading profile...
      </p>

    );


  }







  return (

    <main className="min-h-screen p-8">


      <div className="max-w-3xl mx-auto space-y-8">



        <form
          onSubmit={handleSubmit}
          className="border rounded p-6 space-y-4"
        >


          <h1 className="text-3xl font-bold">
            Candidate Profile
          </h1>



          <input
            value={headline}
            onChange={(e) =>
              setHeadline(e.target.value)
            }
            placeholder="Headline"
            className="border p-2 w-full"
          />



          <textarea
            value={bio}
            onChange={(e) =>
              setBio(e.target.value)
            }
            placeholder="Bio"
            className="border p-2 w-full"
          />



          <input
            value={location}
            onChange={(e) =>
              setLocation(e.target.value)
            }
            placeholder="Location"
            className="border p-2 w-full"
          />


        </form>







        <section className="border rounded p-6 space-y-3">


          <h2 className="font-bold text-xl">
            Resume
          </h2>



          {
            profile?.resume_url && (

              <a
                href={profile.resume_url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                View Current Resume
              </a>

            )
          }



          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleResumeUpload}
            className="border p-2 w-full"
          />



          {
            uploadingResume && (

              <p>
                Uploading resume...
              </p>

            )
          }


        </section>







        <section className="border rounded p-6 space-y-3">


          <h2 className="font-bold text-xl">
            Skills
          </h2>



          {
            skills.map(
              (skill) => (

                <div
                  key={skill.id}
                  className="flex justify-between"
                >

                  <span>
                    {skill.name}
                  </span>


                  <button
                    type="button"
                    onClick={() =>
                      handleDeleteSkill(
                        skill.id,
                      )
                    }
                    className="border px-2"
                  >
                    Delete
                  </button>

                </div>

              )
            )
          }



          <input
            value={skillName}
            onChange={(e) =>
              setSkillName(
                e.target.value,
              )
            }
            placeholder="Skill name"
            className="border p-2 w-full"
          />



          <button
            type="button"
            onClick={handleAddSkill}
            className="border px-3 py-1"
          >
            Add Skill
          </button>


        </section>








        <section className="border rounded p-6 space-y-3">


          <h2 className="font-bold text-xl">
            Education
          </h2>



          {
            education.map(
              (item) => (

                <div
                  key={item.id}
                  className="border p-3 space-y-1"
                >

                  <p className="font-bold">
                    {item.degree}
                  </p>


                  <p>
                    {item.institution}
                  </p>


                  {
                    item.field_of_study && (

                      <p>
                        {item.field_of_study}
                      </p>

                    )
                  }


                  <button
                    type="button"
                    onClick={() =>
                      handleDeleteEducation(
                        item.id,
                      )
                    }
                    className="border px-2 py-1"
                  >
                    Delete
                  </button>

                </div>

              )
            )
          }





          <input
            placeholder="Institution"
            value={educationForm.institution}
            onChange={(e) =>
              setEducationForm({
                ...educationForm,
                institution:e.target.value,
              })
            }
            className="border p-2 w-full"
          />



          <input
            placeholder="Degree"
            value={educationForm.degree}
            onChange={(e) =>
              setEducationForm({
                ...educationForm,
                degree:e.target.value,
              })
            }
            className="border p-2 w-full"
          />



          <input
            placeholder="Field of study"
            value={educationForm.field_of_study}
            onChange={(e) =>
              setEducationForm({
                ...educationForm,
                field_of_study:e.target.value,
              })
            }
            className="border p-2 w-full"
          />



          <input
            placeholder="Start year"
            type="number"
            value={educationForm.start_year}
            onChange={(e) =>
              setEducationForm({
                ...educationForm,
                start_year:e.target.value,
              })
            }
            className="border p-2 w-full"
          />



          <input
            placeholder="End year"
            type="number"
            value={educationForm.end_year}
            onChange={(e) =>
              setEducationForm({
                ...educationForm,
                end_year:e.target.value,
              })
            }
            className="border p-2 w-full"
          />



          <button
            type="button"
            onClick={handleAddEducation}
            className="border px-3 py-1"
          >
            Add Education
          </button>


        </section>







        <section className="border rounded p-6 space-y-3">


          <h2 className="font-bold text-xl">
            Work Experience
          </h2>



          {
            workExperience.map(
              (item) => (

                <div
                  key={item.id}
                  className="border p-3 space-y-1"
                >

                  <p className="font-bold">
                    {item.role}
                  </p>


                  <p>
                    {item.company_name}
                  </p>



                  {
                    item.description && (

                      <p>
                        {item.description}
                      </p>

                    )
                  }



                  <button
                    type="button"
                    onClick={() =>
                      handleDeleteExperience(
                        item.id,
                      )
                    }
                    className="border px-2 py-1"
                  >
                    Delete
                  </button>


                </div>

              )
            )
          }




          <input
            placeholder="Company name"
            value={experienceForm.company_name}
            onChange={(e) =>
              setExperienceForm({
                ...experienceForm,
                company_name:e.target.value,
              })
            }
            className="border p-2 w-full"
          />



          <input
            placeholder="Role"
            value={experienceForm.role}
            onChange={(e) =>
              setExperienceForm({
                ...experienceForm,
                role:e.target.value,
              })
            }
            className="border p-2 w-full"
          />



          <textarea
            placeholder="Description"
            value={experienceForm.description}
            onChange={(e) =>
              setExperienceForm({
                ...experienceForm,
                description:e.target.value,
              })
            }
            className="border p-2 w-full"
          />



          <button
            type="button"
            onClick={handleAddExperience}
            className="border px-3 py-1"
          >
            Add Experience
          </button>


        </section>







        <section className="border rounded p-6 space-y-3">


          <h2 className="font-bold text-xl">
            Certifications
          </h2>



          {
            certifications.map(
              (item) => (

                <div
                  key={item.id}
                  className="border p-3 space-y-1"
                >

                  <p className="font-bold">
                    {item.name}
                  </p>


                  {
                    item.issuer && (

                      <p>
                        {item.issuer}
                      </p>

                    )
                  }


                  {
                    item.issued_year && (

                      <p>
                        {item.issued_year}
                      </p>

                    )
                  }



                  <button
                    type="button"
                    onClick={() =>
                      handleDeleteCertification(
                        item.id,
                      )
                    }
                    className="border px-2 py-1"
                  >
                    Delete
                  </button>


                </div>

              )
            )
          }





          <input
            placeholder="Certification name"
            value={certificationForm.name}
            onChange={(e) =>
              setCertificationForm({
                ...certificationForm,
                name:e.target.value,
              })
            }
            className="border p-2 w-full"
          />



          <input
            placeholder="Issuer"
            value={certificationForm.issuer}
            onChange={(e) =>
              setCertificationForm({
                ...certificationForm,
                issuer:e.target.value,
              })
            }
            className="border p-2 w-full"
          />



          <input
            placeholder="Issued year"
            type="number"
            value={certificationForm.issued_year}
            onChange={(e) =>
              setCertificationForm({
                ...certificationForm,
                issued_year:e.target.value,
              })
            }
            className="border p-2 w-full"
          />



          <button
            type="button"
            onClick={handleAddCertification}
            className="border px-3 py-1"
          >
            Add Certification
          </button>


        </section>


        <div className="mt-8">

          <button
            type="submit"
            className="border px-4 py-2"
          >
            Save Profile
          </button>

        </div>





        {
          error && (

            <p className="text-red-600">
              {error}
            </p>

          )
        }



        {
          message && (

            <p>
              {message}
            </p>

          )
        }



      </div>


    </main>

  );


}