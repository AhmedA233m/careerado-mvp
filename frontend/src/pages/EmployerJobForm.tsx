import {
  useEffect,
  useState,
} from "react";

import type {
  FormEvent,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";


import {
  useAuth,
} from "../features/auth/AuthContext";


import {
  createEmployerJob,
  getEmployerJob,
  updateEmployerJob,
} from "../features/employerJobs/api";


export default function EmployerJobForm() {

  const {
    token,
  } = useAuth();


  const navigate =
    useNavigate();


  const {
    id,
  } = useParams();


  const editing =
    Boolean(id);



  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [requirements, setRequirements] =
    useState("");

  const [location, setLocation] =
    useState("");

  const [employmentType, setEmploymentType] =
    useState("full_time");



  useEffect(() => {

    async function load() {

      if (!editing || !token || !id) {
        return;
      }


      const job =
        await getEmployerJob(
          token,
          id,
        );


      setTitle(job.title);
      setDescription(job.description ?? "");
      setRequirements(job.requirements ?? "");
      setLocation(job.location ?? "");
      setEmploymentType(job.employment_type);

    }


    load();

  }, [
    editing,
    token,
    id,
  ]);





  async function submit(
    event: FormEvent,
  ) {

    event.preventDefault();


    if (!token) {
      return;
    }


    const payload = {

      title,

      description,

      requirements,

      location,

      employment_type:
        employmentType,

    };



    if (editing && id) {

      await updateEmployerJob(
        token,
        id,
        payload,
      );

    } else {

      await createEmployerJob(
        token,
        payload,
      );

    }


    navigate(
      "/employer/jobs",
    );

  }




  return (

    <main className="min-h-screen p-8">

      <div className="max-w-xl mx-auto">


        <h1 className="text-3xl font-bold">

          {
            editing
              ? "Edit Job"
              : "Create Job"
          }

        </h1>



        <form
          onSubmit={submit}
          className="mt-8 space-y-4"
        >


          <input
            className="border p-3 w-full"
            placeholder="Job title"
            value={title}
            onChange={(e)=>
              setTitle(e.target.value)
            }
            required
          />



          <textarea
            className="border p-3 w-full"
            placeholder="Description"
            value={description}
            onChange={(e)=>
              setDescription(e.target.value)
            }
          />



          <textarea
            className="border p-3 w-full"
            placeholder="Requirements"
            value={requirements}
            onChange={(e)=>
              setRequirements(e.target.value)
            }
          />



          <input
            className="border p-3 w-full"
            placeholder="Location"
            value={location}
            onChange={(e)=>
              setLocation(e.target.value)
            }
          />



          <select
            className="border p-3 w-full"
            value={employmentType}
            onChange={(e)=>
              setEmploymentType(
                e.target.value
              )
            }
          >

            <option value="full_time">
              Full Time
            </option>

            <option value="contract">
              Contract
            </option>

            <option value="internship">
              Internship
            </option>

          </select>



          <button
            className="border px-5 py-2 rounded"
          >
            {
              editing
                ? "Update Job"
                : "Create Job"
            }
          </button>


        </form>


      </div>

    </main>

  );

}