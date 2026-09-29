import { CheckCircle2 } from "lucide-react";

import Card from "../ui/Card";

interface ProfileCompletionProps {

  profile: {
    headline?: string | null;
    bio?: string | null;
    location?: string | null;
    resume_url?: string | null;
  };

  skillsCount: number;

  educationCount: number;

  experienceCount: number;

  certificationCount: number;

}



export default function ProfileCompletion(
  {
    profile,
    skillsCount,
    educationCount,
    experienceCount,
    certificationCount,
  }: ProfileCompletionProps
) {


  let completed = 0;


  const total = 8;



  if(profile.headline)
    completed++;


  if(profile.bio)
    completed++;


  if(profile.location)
    completed++;


  if(profile.resume_url)
    completed++;


  if(skillsCount > 0)
    completed++;


  if(educationCount > 0)
    completed++;


  if(experienceCount > 0)
    completed++;


  if(certificationCount > 0)
    completed++;




  const percentage =
    Math.round(
      (completed / total) * 100,
    );




  return (

    <Card hover={false}>

      <div className="flex items-baseline justify-between gap-4">

        <h2 className="text-base font-semibold text-ink">
          Profile Completion
        </h2>

        <span className="font-display text-2xl font-semibold text-primary">
          {percentage}%
        </span>

      </div>


      <div
        role="progressbar"
        aria-label="Profile completion"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
        className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-surface"
      >

        <div
          className={`
            h-full rounded-full
            transition-[width] duration-500 motion-reduce:transition-none
            ${percentage === 100 ? "bg-success" : "bg-primary"}
          `}
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>


      <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">

        {percentage === 100 && (
          <CheckCircle2
            className="h-4 w-4 text-success"
            aria-hidden="true"
          />
        )}

        {percentage === 100
          ? "Your profile is complete."
          : `${completed} of ${total} sections complete`}

      </p>

    </Card>

  );

}