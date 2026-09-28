import Card from "../ui/Card";


interface CertificationItem {

  name: string;

  issuer: string | null;

  issued_year: number | null;

}



interface CertificationCardProps {

  certifications: CertificationItem[];

}



export default function CertificationCard({
  certifications,
}: CertificationCardProps) {


  return (

    <Card>


      <h2 className="text-xl font-bold">
        Certifications
      </h2>



      {
        certifications.length === 0 ? (

          <p className="mt-3 text-gray-500">
            No certifications added
          </p>

        )

        :

        (

          <ul className="
            mt-4
            space-y-3
          ">


            {
              certifications.map(
                (cert, index) => (

                  <li
                    key={index}
                    className="
                      border
                      rounded-lg
                      p-4
                    "
                  >


                    <p className="font-bold">
                      {cert.name}
                    </p>



                    {
                      cert.issuer && (

                        <p className="text-gray-700">
                          {cert.issuer}
                        </p>

                      )
                    }



                    {
                      cert.issued_year && (

                        <p className="text-sm text-gray-500">

                          Issued:
                          {" "}
                          {cert.issued_year}

                        </p>

                      )
                    }



                  </li>

                )
              )
            }


          </ul>

        )
      }



    </Card>

  );

}