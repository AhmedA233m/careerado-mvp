import {
  useEffect,
  useState,
  type FormEvent,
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


export default function CandidateProfilePage() {

  const { token } = useAuth();

  const [profile, setProfile] =
    useState<CandidateProfile | null>(null);

  const [headline, setHeadline] =
    useState("");

  const [bio, setBio] =
    useState("");

  const [location, setLocation] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [message, setMessage] =
    useState("");


  useEffect(() => {

    async function loadProfile() {

      if (!token) {
        return;
      }

      try {

        const data =
          await getProfile(token);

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

      } catch {

        setProfile(null);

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


    const payload = {
      headline,
      bio,
      location,
    };


    try {

      let data;

      if (profile) {

        data =
          await updateProfile(
            token,
            payload,
          );

      } else {

        data =
          await createProfile(
            token,
            payload,
          );

      }


      setProfile(data);

      setMessage(
        "Profile saved successfully",
      );


    } catch {

      setMessage(
        "Failed to save profile",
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

    <main className="min-h-screen flex items-center justify-center">

      <form
        onSubmit={handleSubmit}
        className="space-y-4 w-full max-w-md"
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


        <button
          type="submit"
          className="border px-4 py-2"
        >
          Save Profile
        </button>


        {message && (
          <p>
            {message}
          </p>
        )}

      </form>

    </main>

  );
}