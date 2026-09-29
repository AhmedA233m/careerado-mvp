import ProfileCompletion from "./ProfileCompletion";



interface ProfileHeaderProps {

  profile: {
    headline?: string | null;
    bio?: string | null;
    location?: string | null;
    resume_url?: string | null;
  } | null;

  skillsCount: number;

  educationCount: number;

  experienceCount: number;

  certificationCount: number;

}



export default function ProfileHeader(
  {
    profile,
    skillsCount,
    educationCount,
    experienceCount,
    certificationCount,
  }: ProfileHeaderProps
) {


  return (

    <section className="space-y-6">


      <div>

        {/* <p className="text-sm font-semibold text-primary">
          Candidate workspace
        </p> */}

        {/* <h1 className="mt-2 text-4xl font-bold tracking-tight text-ink">
          Candidate Profile
        </h1> */}

        {/* <p className="mt-3 max-w-2xl text-muted">
          Build your professional identity and improve your job opportunities.
        </p> */}

      </div>




      {
        profile && (

          <ProfileCompletion

            profile={profile}

            skillsCount={skillsCount}

            educationCount={educationCount}

            experienceCount={experienceCount}

            certificationCount={certificationCount}

          />

        )
      }



    </section>

  );

}