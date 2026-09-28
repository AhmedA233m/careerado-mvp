import Card from "../ui/Card";


interface CandidateSummaryProps {

  name: string;

  email: string;

  headline: string | null;

  location: string | null;

  bio: string | null;

}



export default function CandidateSummary({
  name,
  email,
  headline,
  location,
  bio,
}: CandidateSummaryProps) {


  return (

    <Card>


      <h2 className="text-2xl font-bold">

        {name}

      </h2>



      <div className="mt-4 space-y-2">


        <p>
          <span className="font-medium">
            Email:
          </span>

          {" "}

          {email}
        </p>



        <p>
          <span className="font-medium">
            Headline:
          </span>

          {" "}

          {headline || "Not provided"}
        </p>




        <p>
          <span className="font-medium">
            Location:
          </span>

          {" "}

          {location || "Not provided"}
        </p>




        <div className="mt-4">


          <p className="font-medium">
            Bio
          </p>


          <p className="mt-1 whitespace-pre-line text-gray-700">

            {bio || "Not provided"}

          </p>


        </div>



      </div>


    </Card>

  );

}