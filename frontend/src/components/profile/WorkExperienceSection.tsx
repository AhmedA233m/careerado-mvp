import type React from "react";

import ProfileSection from "./ProfileSection";

import type {
  WorkExperience,
} from "../../features/candidateDetails/types";


interface Props {

  workExperience: WorkExperience[];

  experienceForm: {
    company_name: string;
    role: string;
    description: string;
  };

  setExperienceForm: React.Dispatch<
    React.SetStateAction<{
      company_name: string;
      role: string;
      description: string;
    }>
  >;

  onAddExperience: () => void;

  onDeleteExperience: (
    id: number,
  ) => void;

}



export default function WorkExperienceSection({

  workExperience,

  experienceForm,

  setExperienceForm,

  onAddExperience,

  onDeleteExperience,

}: Props) {


  return (

    <ProfileSection
      title="Work Experience"
    >


      <div className="space-y-4">


        {
          workExperience.map(
            (item) => (

              <div
                key={item.id}
                className="
                  border
                  rounded
                  p-4
                  space-y-2
                "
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
                    onDeleteExperience(
                      item.id,
                    )
                  }
                  className="
                    border
                    px-3
                    py-1
                    rounded
                  "
                >
                  Delete
                </button>


              </div>

            )
          )
        }





        <input
          placeholder="Company name"
          value={
            experienceForm.company_name
          }
          onChange={(e) =>
            setExperienceForm({
              ...experienceForm,
              company_name:
                e.target.value,
            })
          }
          className="
            border
            rounded
            p-3
            w-full
          "
        />





        <input
          placeholder="Role"
          value={
            experienceForm.role
          }
          onChange={(e) =>
            setExperienceForm({
              ...experienceForm,
              role:
                e.target.value,
            })
          }
          className="
            border
            rounded
            p-3
            w-full
          "
        />





        <textarea
          placeholder="Description"
          value={
            experienceForm.description
          }
          onChange={(e) =>
            setExperienceForm({
              ...experienceForm,
              description:
                e.target.value,
            })
          }
          className="
            border
            rounded
            p-3
            w-full
          "
        />





        <button
          type="button"
          onClick={onAddExperience}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-4
            py-2
            rounded-lg
          "
        >
          Add Experience
        </button>


      </div>


    </ProfileSection>

  );

}