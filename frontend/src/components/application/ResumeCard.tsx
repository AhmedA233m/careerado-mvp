import Card from "../ui/Card";


interface ResumeCardProps {

  resumeUrl: string | null;

}



export default function ResumeCard({
  resumeUrl,
}: ResumeCardProps) {


  return (

    <Card>


      <h2 className="text-xl font-bold">
        Resume
      </h2>



      {
        resumeUrl ? (

          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-block
              mt-4
              border
              rounded-lg
              px-4
              py-2
            "
          >

            View Resume

          </a>

        )

        :

        (

          <p className="mt-3 text-gray-500">
            No resume uploaded
          </p>

        )
      }



    </Card>

  );

}