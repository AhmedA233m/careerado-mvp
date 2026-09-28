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

    <section
      className="
        border
        rounded
        p-6
        space-y-3
      "
    >


      <h2
        className="
          font-bold
          text-xl
        "
      >
        Skills
      </h2>




      {
        skills.length === 0 ? (

          <p className="text-gray-500">
            No skills added yet.
          </p>

        ) : (

          skills.map(
            (skill) => (

              <div
                key={skill.id}
                className="
                  flex
                  justify-between
                  items-center
                  border-b
                  py-2
                "
              >


                <span>
                  {skill.name}
                </span>



                <button
                  type="button"
                  onClick={() =>
                    onDeleteSkill(
                      skill.id,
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

        )
      }







      <input

        value={skillName}

        onChange={(e) =>
          setSkillName(
            e.target.value,
          )
        }

        placeholder="Skill name"

        className="
          border
          rounded
          p-2
          w-full
        "

      />





      <button

        type="button"

        onClick={onAddSkill}

        className="
          border
          px-4
          py-2
          rounded
        "

      >

        Add Skill

      </button>



    </section>

  );

}