import {
  useEffect,
  useState,
} from "react";


import {
  useNavigate,
  useParams,
} from "react-router-dom";


import {
  useAuth,
} from "../features/auth/AuthContext";


import {
  getEmployerApplicationById,
  updateApplicationStatus,
} from "../features/employerApplications/api";


import type {
  EmployerApplication,
} from "../features/employerApplications/types";


import ConfirmModal from "../components/ui/ConfirmModal";


import {
  getErrorMessage,
} from "../utils/error";



type ApplicationStatus =
  | "submitted"
  | "reviewing"
  | "accepted"
  | "rejected";




function formatStatus(
  status: string,
) {

  return (
    status.charAt(0).toUpperCase()
    +
    status.slice(1)
  );

}





export default function EmployerApplicationDetails() {


  const {
    id,
  } = useParams();



  const navigate =
    useNavigate();



  const {
    token,
  } = useAuth();




  const [
    application,
    setApplication,
  ] = useState<EmployerApplication | null>(
    null,
  );



  const [
    loading,
    setLoading,
  ] = useState(true);



  const [
    selectedStatus,
    setSelectedStatus,
  ] = useState<ApplicationStatus | null>(
    null,
  );



  const [
    error,
    setError,
  ] = useState("");





  async function loadApplication() {


    if (!token || !id) {
      return;
    }



    try {


      const data =
        await getEmployerApplicationById(
          token,
          id,
        );


      setApplication(data);



    } catch (error) {


      setError(
        getErrorMessage(error),
      );


    } finally {


      setLoading(false);


    }


  }





  useEffect(() => {

    loadApplication();

  }, [token, id]);








  async function changeStatus(
    status: ApplicationStatus,
  ) {


    if (!token || !id) {
      return;
    }



    try {


      await updateApplicationStatus(
        token,
        id,
        status,
      );


      setSelectedStatus(null);


      await loadApplication();



    } catch (error) {


      setError(
        getErrorMessage(error),
      );


    }


  }







  if (loading) {


    return (

      <p className="p-8">

        Loading application...

      </p>

    );

  }





  if (!application) {


    return (

      <p className="p-8">

        Application not found

      </p>

    );

  }








  return (

    <main className="min-h-screen p-8">


    <div className="max-w-3xl mx-auto border rounded p-6">


        <button

        className="mb-6 border px-3 py-1 rounded"

        onClick={() =>
            navigate(
            "/employer/applications",
            )
        }

        >

        ← Back

        </button>





        <h1 className="text-3xl font-bold">

        {application.candidate_name}

        </h1>





        <div className="mt-6 space-y-2">


        <p>

            <strong>Email:</strong>{" "}

            {application.candidate_email}

        </p>



        <p>

            <strong>Applied For:</strong>{" "}

            {application.job_title}

        </p>


        </div>







        <section className="mt-8">


        <h2 className="font-bold text-xl">

            Candidate Profile

        </h2>



        <div className="mt-3 space-y-2">


            <p>

            <strong>Headline:</strong>{" "}

            {
                application.candidate_headline
                ||
                "Not provided"
            }

            </p>




            <p>

            <strong>Location:</strong>{" "}

            {
                application.candidate_location
                ||
                "Not provided"
            }

            </p>




            <p>

            <strong>Bio:</strong>

            </p>



            <p className="whitespace-pre-line">

            {
                application.candidate_bio
                ||
                "Not provided"
            }

            </p>


        </div>


        </section>









        <section className="mt-8">


        <h2 className="font-bold text-xl">

            Skills

        </h2>




        {
            application.skills.length === 0 ? (

            <p className="mt-2">

                No skills added

            </p>

            )
            :
            (

            <ul className="mt-3 list-disc ml-6">

                {
                application.skills.map(
                    (skill) => (

                    <li key={skill}>

                        {skill}

                    </li>

                    )
                )
                }

            </ul>

            )
        }



        </section>









        <section className="mt-8">


        <h2 className="font-bold text-xl">

            Education

        </h2>




        {
            application.education.length === 0 ? (

            <p className="mt-2">

                No education added

            </p>

            )
            :
            (

            <div className="mt-3 space-y-3">


                {
                application.education.map(
                    (item, index) => (

                    <div
                        key={index}
                        className="border rounded p-3"
                    >


                        <p className="font-bold">

                        {item.degree}

                        </p>



                        <p>

                        {item.institution}

                        </p>



                        {
                        item.field_of_study &&
                        (

                            <p>

                            {item.field_of_study}

                            </p>

                        )
                        }



                        {
                        (item.start_year ||
                        item.end_year) &&
                        (

                            <p>

                            {item.start_year}
                            {" - "}
                            {item.end_year}

                            </p>

                        )
                        }



                    </div>

                    )
                )
                }


            </div>

            )
        }


        </section>









        <section className="mt-8">


        <h2 className="font-bold text-xl">

            Work Experience

        </h2>




        {
            application.work_experience.length === 0 ? (

            <p className="mt-2">

                No work experience added

            </p>

            )
            :
            (

            <div className="mt-3 space-y-3">


                {
                application.work_experience.map(
                    (item, index) => (

                    <div
                        key={index}
                        className="border rounded p-3"
                    >


                        <p className="font-bold">

                        {item.role}

                        </p>



                        <p>

                        {item.company_name}

                        </p>



                        {
                        item.description &&
                        (

                            <p className="mt-2">

                            {item.description}

                            </p>

                        )
                        }


                    </div>

                    )
                )
                }


            </div>

            )
        }



        </section>









        <section className="mt-8">


        <h2 className="font-bold text-xl">

            Certifications

        </h2>




        {
            application.certifications.length === 0 ? (

            <p className="mt-2">

                No certifications added

            </p>

            )
            :
            (

            <ul className="mt-3 list-disc ml-6">


                {
                application.certifications.map(
                    (cert, index) => (

                    <li key={index}>

                        {cert.name}

                        {
                        cert.issuer &&
                        ` - ${cert.issuer}`
                        }

                    </li>

                    )
                )
                }


            </ul>

            )
        }



        </section>









        <section className="mt-8">


        <h2 className="font-bold text-xl">

            Resume

        </h2>




        {
            application.resume_url ? (

            <a

                href={
                application.resume_url
                }

                target="_blank"

                rel="noopener noreferrer"

                className="inline-block mt-3 border px-4 py-2 rounded"

            >

                View Resume

            </a>


            )
            :
            (

            <p className="mt-2">

                No resume uploaded

            </p>

            )
        }


        </section>









        <section className="mt-8">


        <h2 className="font-bold text-xl">

            Cover Letter

        </h2>




        <p className="mt-2 whitespace-pre-line">

            {
            application.cover_letter
            ||
            "No cover letter provided"
            }

        </p>


        </section>









        <section className="mt-8">


        <h2 className="font-bold text-xl">

            Application Status

        </h2>




        <p className="mt-2">

            {
            formatStatus(
                application.status,
            )
            }

        </p>





        <select

            className="border rounded px-3 py-2 mt-3"

            value={
            selectedStatus
            ??
            application.status
            }


            disabled={
            application.status === "accepted"
            ||
            application.status === "rejected"
            }


            onChange={(event) =>
            setSelectedStatus(
                event.target.value as ApplicationStatus,
            )
            }

        >


            <option value={application.status}>

            {
                formatStatus(
                application.status,
                )
            }

            </option>



            {
            application.status === "submitted"
            &&
            (

                <option value="reviewing">

                Reviewing

                </option>

            )
            }





            {
            application.status === "reviewing"
            &&
            (

                <>

                <option value="accepted">

                    Accepted

                </option>


                <option value="rejected">

                    Rejected

                </option>


                </>

            )
            }



        </select>



        </section>








        {
        error
        &&
        (

            <p className="mt-6 text-red-600">

            {error}

            </p>

        )
        }



    </div>









    {
        selectedStatus
        &&
        (

        <ConfirmModal


            title="Update Application Status?"



            message={
            `Change application status to ${formatStatus(selectedStatus)}?`
            }



            onCancel={() =>
            setSelectedStatus(null)
            }



            onConfirm={() =>
            changeStatus(
                selectedStatus,
            )
            }


        />

        )
    }





    </main>

  );

}