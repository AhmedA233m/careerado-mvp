import type React from "react";

import { Briefcase, Plus, Trash2 } from "lucide-react";

import ProfileSection from "./ProfileSection";
import Button from "../ui/Button";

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


const labelClass = "block text-sm font-medium text-ink";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary-light";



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


      <div className="space-y-5">


        {
          workExperience.length === 0 && (

            <p className="rounded-xl border border-dashed border-border bg-surface px-4 py-6 text-center text-sm text-muted">
              No work experience added yet.
            </p>

          )
        }



        {
          workExperience.length > 0 && (

            <div className="space-y-3">

              {
                workExperience.map(
                  (item) => (

                    <div
                      key={item.id}
                      className="flex items-start gap-4 rounded-xl border border-border bg-white p-4"
                    >


                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                        <Briefcase className="h-5 w-5" aria-hidden="true" />
                      </div>


                      <div className="min-w-0 flex-1">

                        <p className="break-words font-semibold text-ink">
                          {item.role}
                        </p>


                        <p className="mt-0.5 break-words text-sm text-ink">
                          {item.company_name}
                        </p>


                        {
                          item.description && (

                            <p className="mt-2 whitespace-pre-line break-words text-sm text-muted">
                              {item.description}
                            </p>

                          )
                        }

                      </div>


                      <button
                        type="button"
                        onClick={() =>
                          onDeleteExperience(
                            item.id,
                          )
                        }
                        className="shrink-0 rounded-lg p-2 text-muted outline-none transition hover:bg-danger-bg hover:text-danger focus:ring-2 focus:ring-danger-bg"
                        aria-label={`Delete experience ${item.role} at ${item.company_name}`}
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>


                    </div>

                  )
                )
              }

            </div>

          )
        }





        <div className="space-y-4 rounded-xl bg-surface p-4 sm:p-5">


          <h3 className="text-sm font-semibold text-ink">
            Add work experience
          </h3>


          <div className="grid gap-4 sm:grid-cols-2">


            <label className={labelClass}>
              Company name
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
                className={inputClass}
              />
            </label>





            <label className={labelClass}>
              Role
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
                className={inputClass}
              />
            </label>


          </div>





          <label className={labelClass}>
            Description
            <textarea
              placeholder="Description"
              rows={4}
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
              className={`${inputClass} resize-y`}
            />
          </label>





          <div className="flex justify-end">

            <Button
              type="button"
              onClick={onAddExperience}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Experience
            </Button>

          </div>


        </div>


      </div>


    </ProfileSection>

  );

}