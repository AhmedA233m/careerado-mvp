import Card from "../ui/Card";



interface SkillsCardProps {

  skills: string[];

}



export default function SkillsCard({
  skills,
}: SkillsCardProps) {


  return (

    <Card>


      <h2 className="text-xl font-bold">
        Skills
      </h2>



      {
        skills.length === 0 ? (

          <p className="mt-3 text-gray-500">
            No skills added
          </p>

        )

        :

        (

          <div
            className="
              mt-4
              flex
              flex-wrap
              gap-2
            "
          >

            {
              skills.map(
                (skill) => (

                  <span
                    key={skill}
                    className="
                      bg-red-100
                      text-red-700
                      px-3
                      py-1
                      rounded-full
                      text-sm
                    "
                  >

                    {skill}

                  </span>

                )
              )
            }


          </div>

        )
      }



    </Card>

  );

}