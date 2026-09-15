import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { useAuth } from "../features/auth/AuthContext";
import {
  createCompany,
  getCompany,
  updateCompany,
} from "../features/companies/api";
import type { Company } from "../features/companies/types";

import {
  getErrorMessage,
} from "../utils/error";


export default function CompanyProfile() {
  const { token } = useAuth();

  const [company, setCompany] = useState<Company | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [industry, setIndustry] = useState("");
  const [location, setLocation] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");


  useEffect(() => {

      async function loadCompany() {

        if (!token) {
          return;
        }


        try {

          const data =
            await getCompany(token);


          setCompany(data);

          setName(data.name);
          setDescription(data.description ?? "");
          setIndustry(data.industry ?? "");
          setLocation(data.location ?? "");


        } catch (error) {


          setError(
            getErrorMessage(error),
          );


        } finally {


          setLoading(false);


        }

      }


      loadCompany();


    }, [token]);


  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!token) {
      return;
    }

    setSaving(true);
    setMessage("");

    const payload = {
      name,
      description: description || null,
      industry: industry || null,
      location: location || null,
    };

    try {
      const savedCompany = company
        ? await updateCompany(token, payload)
        : await createCompany(token, payload);

      setCompany(savedCompany);

      setMessage(
        company
          ? "Company updated successfully."
          : "Company created successfully."
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? getErrorMessage(error)
          : "Unable to save company."
      );
    } finally {
      setSaving(false);
    }
  }


  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p>Loading company...</p>
      </main>
    );
  }


  return (
    <main className="min-h-screen px-6 py-10">
      <div className="max-w-2xl mx-auto">

        <h1 className="text-3xl font-bold">
          {company ? "Company Profile" : "Create Company"}
        </h1>

        <p className="mt-2 text-gray-600">
          {company
            ? "Manage your company information."
            : "Create your company profile before posting jobs."}
        </p>

        {
          error && (
            <p className="text-sm">
              {error}
            </p>
          )
        }

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <div>
            <label className="block font-medium mb-2">
              Company Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>


          <div>
            <label className="block font-medium mb-2">
              Description
            </label>

            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={5}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>


          <div>
            <label className="block font-medium mb-2">
              Industry
            </label>

            <input
              type="text"
              value={industry}
              onChange={(event) => setIndustry(event.target.value)}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>


          <div>
            <label className="block font-medium mb-2">
              Location
            </label>

            <input
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>


          {message && (
            <p className="text-sm">
              {message}
            </p>
          )}


          <button
            type="submit"
            disabled={saving}
            className="px-5 py-3 rounded-lg border font-medium disabled:opacity-50"
          >
            {saving
              ? "Saving..."
              : company
                ? "Update Company"
                : "Create Company"}
          </button>

        </form>

      </div>
    </main>
  );
}