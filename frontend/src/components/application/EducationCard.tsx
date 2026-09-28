import Card from "../ui/Card";


interface EducationItem {

  institution: string;

  degree: string;

  field_of_study: string | null;

  start_year: number | null;

  end_year: number | null;

}



interface EducationCardProps {

  education: EducationItem[];

}



export default function EducationCard({
  education,
}: EducationCardProps) {


  return (

    <Card>


      <h2 className="text-xl font-bold">
        Education
      </h2>



      {
        education.length === 0 ? (

          <p className="mt-3 text-gray-500">
            No education added
          </p>

        )

        :

        (

          <div className="mt-4 space-y-4">


            {
              education.map(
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

                      {item.degree}

                    </h3>



                    <p>
                      {item.institution}
                    </p>




                    {
                      item.field_of_study && (

                        <p className="text-gray-600">

                          {item.field_of_study}

                        </p>

                      )
                    }




                    {
                      (
                        item.start_year
                        ||
                        item.end_year
                      )
                      &&
                      (

                        <p className="text-sm text-gray-500 mt-2">

                          {item.start_year || ""}

                          {" - "}

                          {item.end_year || ""}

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