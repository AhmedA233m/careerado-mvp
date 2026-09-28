import type React from "react";

import ProfileSection from "./ProfileSection";

import type {
  Education,
} from "../../features/candidateDetails/types";


interface Props {

  education: Education[];

  educationForm: {
    institution: string;
    degree: string;
    field_of_study: string;
    start_year: string;
    end_year: string;
  };

  setEducationForm: React.Dispatch<
    React.SetStateAction<{
      institution: string;
      degree: string;
      field_of_study: string;
      start_year: string;
      end_year: string;
    }>
  >;

  onAddEducation: () => void;

  onDeleteEducation: (
    id: number,
  ) => void;

}



export default function EducationSection({
  education,
  educationForm,
  setEducationForm,
  onAddEducation,
  onDeleteEducation,
}: Props) {


  return (

    <ProfileSection
      title="Education"
    >


      <div className="space-y-4">


        {
          education.map(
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
                  {item.degree}
                </p>


                <p>
                  {item.institution}
                </p>



                {
                  item.field_of_study && (

                    <p>
                      {item.field_of_study}
                    </p>

                  )
                }



                {
                  item.start_year && (

                    <p>
                      {item.start_year}
                      {" - "}
                      {item.end_year || "Present"}
                    </p>

                  )
                }



                <button
                  type="button"
                  onClick={() =>
                    onDeleteEducation(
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
          placeholder="Institution"
          value={
            educationForm.institution
          }
          onChange={(e) =>
            setEducationForm({
              ...educationForm,
              institution:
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
          placeholder="Degree"
          value={
            educationForm.degree
          }
          onChange={(e) =>
            setEducationForm({
              ...educationForm,
              degree:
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
          placeholder="Field of study"
          value={
            educationForm.field_of_study
          }
          onChange={(e) =>
            setEducationForm({
              ...educationForm,
              field_of_study:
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
          placeholder="Start year"
          type="number"
          value={
            educationForm.start_year
          }
          onChange={(e) =>
            setEducationForm({
              ...educationForm,
              start_year:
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
          placeholder="End year"
          type="number"
          value={
            educationForm.end_year
          }
          onChange={(e) =>
            setEducationForm({
              ...educationForm,
              end_year:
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
          onClick={onAddEducation}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-4
            py-2
            rounded-lg
          "
        >
          Add Education
        </button>


      </div>


    </ProfileSection>

  );

}