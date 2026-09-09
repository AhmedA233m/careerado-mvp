import {
  useEffect,
  useState,
} from "react";

import {
  getJobs,
} from "../features/jobs/api";

import type {
  Job,
} from "../features/jobs/types";

import {
  Link,
} from "react-router-dom";


export default function Jobs() {

  const [jobs, setJobs] =
    useState<Job[]>([]);

  const [keyword, setKeyword] =
    useState("");

  const [location, setLocation] =
    useState("");

  const [employmentType, setEmploymentType] =
    useState("");


  async function loadJobs() {

    const data =
      await getJobs({
        keyword,
        location,
        employment_type: employmentType,
      });

    setJobs(data);

  }


  useEffect(() => {

    loadJobs();

  }, []);


  return (

    <main className="min-h-screen p-8">

      <h1 className="text-3xl font-bold mb-6">
        Find Jobs
      </h1>


      <div className="space-y-3 mb-8">

        <input
          className="border p-2 w-full"
          placeholder="Keyword"
          value={keyword}
          onChange={(e) =>
            setKeyword(e.target.value)
          }
        />


        <input
          className="border p-2 w-full"
          placeholder="Location"
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
        />


        <select
          className="border p-2 w-full"
          value={employmentType}
          onChange={(e) =>
            setEmploymentType(e.target.value)
          }
        >
          <option value="">
            All Employment Types
          </option>

          <option value="full_time">
            Full Time
          </option>

          <option value="part_time">
            Part Time
          </option>

          <option value="contract">
            Contract
          </option>

          <option value="internship">
            Internship
          </option>

        </select>


        <button
          className="border px-4 py-2"
          onClick={loadJobs}
        >
          Search
        </button>

      </div>


      <div className="space-y-4">

        {jobs.map((job) => (

          <Link
            key={job.id}
            to={`/jobs/${job.id}`}
            className="border p-4 block"
          >

            <h2 className="text-xl font-bold">
              {job.title}
            </h2>


            <p>
              {job.company_name}
            </p>


            <p>
              {job.location}
            </p>


            <p>
              {job.employment_type}
            </p>

          </Link>

        ))}

      </div>

    </main>

  );
}