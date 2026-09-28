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

    <div
      className="
        border
        rounded-xl
        p-6
        space-y-3
      "
    >


      <div
        className="
          flex
          justify-between
          font-bold
        "
      >

        <span>
          Profile Completion
        </span>


        <span>
          {percentage}%
        </span>

      </div>




      <div
        className="
          w-full
          h-3
          bg-gray-200
          rounded
        "
      >

        <div

          className="
            h-3
            rounded
            bg-blue-600
            hover:bg-blue-700
          "

          style={{
            width: `${percentage}%`,
          }}

        />

      </div>


    </div>

  );

}