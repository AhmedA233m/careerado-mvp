import Card from "../ui/Card";


interface ExperienceItem {

  company_name: string;

  role: string;

  description: string | null;

  start_date: string | null;

  end_date: string | null;

}



interface ExperienceCardProps {

  experiences: ExperienceItem[];

}



export default function ExperienceCard({
  experiences,
}: ExperienceCardProps) {


  return (

    <Card>


      <h2 className="text-xl font-bold">
        Work Experience
      </h2>




      {
        experiences.length === 0 ? (

          <p className="mt-3 text-gray-500">
            No work experience added
          </p>

        )

        :

        (

          <div className="mt-4 space-y-4">


            {
              experiences.map(
                (item, index) => (

                  <div
                    key={index}
                    className="
                      border
                      rounded-lg
                      p-4
                    "
                  >



                    <h3 className="font-bold">

                      {item.role}

                    </h3>




                    <p>
                      {item.company_name}
                    </p>




                    {
                      (
                        item.start_date
                        ||
                        item.end_date
                      )
                      &&
                      (

                        <p className="text-sm text-gray-500 mt-2">

                          {item.start_date || ""}

                          {" - "}

                          {item.end_date || ""}

                        </p>

                      )
                    }





                    {
                      item.description && (

                        <p
                          className="
                            mt-3
                            whitespace-pre-line
                            text-gray-700
                          "
                        >

                          {item.description}

                        </p>

                      )
                    }



                  </div>

                )
              )
            }



          </div>

        )
      }




    </Card>

  );

}