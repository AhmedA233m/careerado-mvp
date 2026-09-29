import { Plus, X } from "lucide-react";

import ProfileSection from "./ProfileSection";
import Button from "../ui/Button";

import type {
  Skill,
} from "../../features/candidateDetails/types";


interface SkillsSectionProps {

  skills: Skill[];

  skillName: string;

  setSkillName: (
    value: string,
  ) => void;

  onAddSkill: () => void;

  onDeleteSkill: (
    id: number,
  ) => void;

}



export default function SkillsSection(
  {
    skills,
    skillName,
    setSkillName,
    onAddSkill,
    onDeleteSkill,
  }: SkillsSectionProps
) {


  return (

    <ProfileSection title="Skills">


      {
        skills.length === 0 ? (

          <p className="rounded-xl border border-dashed border-border bg-surface px-4 py-6 text-center text-sm text-muted">
            No skills added yet.
          </p>

        ) : (

          <div className="flex flex-wrap gap-2">

            {
              skills.map(
                (skill) => (

                  <span
                    key={skill.id}
                    className="
                      inline-flex items-center gap-1
                      rounded-full bg-primary-light
                      py-1 pl-3.5 pr-1.5
                      text-sm font-medium text-primary
                    "
                  >

                    {skill.name}


                    <button
                      type="button"
                      onClick={() =>
                        onDeleteSkill(
                          skill.id,
                        )
                      }
                      className="
                        rounded-full p-1
                        text-primary/70 outline-none transition
                        hover:bg-white hover:text-danger
                        focus:ring-2 focus:ring-primary
                      "
                      aria-label={`Delete skill ${skill.name}`}
                      title="Delete"
                    >

                      <X className="h-3.5 w-3.5" aria-hidden="true" />

                    </button>

                  </span>

                )
              )
            }

          </div>

        )
      }







      <div className="flex gap-2">

        <input

          value={skillName}

          onChange={(e) =>
            setSkillName(
              e.target.value,
            )
          }

          placeholder="Skill name"

          aria-label="Skill name"

          className="
            min-w-0 flex-1 rounded-xl
            border border-border bg-white
            px-3.5 py-2.5 text-sm text-ink
            placeholder:text-muted/60
            outline-none transition
            focus:border-primary focus:ring-2 focus:ring-primary-light
          "

        />


        <Button
          type="button"
          onClick={onAddSkill}
          className="shrink-0"
        >

          <Plus className="h-4 w-4" aria-hidden="true" />

          Add Skill

        </Button>

      </div>



    </ProfileSection>

  );

}