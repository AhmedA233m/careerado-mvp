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



type ApplicationStatus =
  | "submitted"
  | "reviewing"
  | "accepted"
  | "rejected";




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








  async function loadApplication() {


    if (!token || !id) {
      return;
    }



    const data =
      await getEmployerApplicationById(
        token,
        id,
      );


    setApplication(data);

    setLoading(false);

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



    await updateApplicationStatus(
      token,
      id,
      status,
    );



    navigate(
      "/employer/applications",
    );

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





        <h1 className="text-3xl font-bold">
          {application.candidate_name}
        </h1>





        <p className="mt-4">
          Email:
          {" "}
          {application.candidate_email}
        </p>





        <p className="mt-2">
          Job:
          {" "}
          {application.job_title}
        </p>









        <div className="mt-6">


          <h2 className="font-bold">
            Cover Letter
          </h2>




          <p className="mt-2">

            {
              application.cover_letter ||
              "No cover letter provided"
            }

          </p>



        </div>









        <div className="mt-6">



          <p>
            Current Status:
            {" "}
            {application.status}
          </p>







          <select

            className="border rounded px-3 py-2 mt-3"


            value={
              application.status
            }


            disabled={
              application.status === "accepted" ||
              application.status === "rejected"
            }



            onChange={(event) =>
              setSelectedStatus(
                event.target.value as ApplicationStatus,
              )
            }


          >




            {
              application.status === "submitted" && (

                <option value="reviewing">
                  Reviewing
                </option>

              )
            }






            {
              application.status === "reviewing" && (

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






            {
              application.status === "accepted" && (

                <option value="accepted">
                  Accepted
                </option>

              )
            }






            {
              application.status === "rejected" && (

                <option value="rejected">
                  Rejected
                </option>

              )
            }




          </select>






        </div>





      </div>









      {
        selectedStatus && (

          <ConfirmModal



            title="Update Application Status?"



            message={
              `Are you sure you want to change the application status to ${selectedStatus}?`
            }





            onCancel={() =>
              setSelectedStatus(null)
            }







            onConfirm={async () => {



              await changeStatus(
                selectedStatus,
              );



              setSelectedStatus(null);



            }}



          />

        )
      }






    </main>

  );

}