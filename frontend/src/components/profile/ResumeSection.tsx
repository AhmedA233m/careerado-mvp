import type {
  ChangeEvent,
} from "react";



interface ResumeSectionProps {


  resumeUrl:
    | string
    | null;



  uploading: boolean;



  onUpload: (
    event: ChangeEvent<HTMLInputElement>,
  ) => void;


}




export default function ResumeSection(
  {
    resumeUrl,
    uploading,
    onUpload,
  }: ResumeSectionProps,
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
        Resume
      </h2>





      {
        resumeUrl ? (

            <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
                text-blue-600
                underline
            "
            >
            View Current Resume
            </a>

        ) : (

            <p>
            No resume uploaded yet.
            </p>

        )
      }





      <input

        type="file"

        accept="
          .pdf,
          .doc,
          .docx
        "

        onChange={onUpload}

        className="
          border
          p-2
          w-full
        "

      />





      {
        uploading && (

          <p>
            Uploading resume...
          </p>

        )
      }




    </section>

  );

}