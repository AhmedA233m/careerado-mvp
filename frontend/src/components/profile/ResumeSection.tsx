import type {
  ChangeEvent,
} from "react";

import { ExternalLink, FileText, Loader2 } from "lucide-react";

import ProfileSection from "./ProfileSection";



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

    <ProfileSection title="Resume">


      {
        resumeUrl ? (

          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2
              rounded-xl bg-primary-light px-4 py-2.5
              text-sm font-semibold text-primary
              outline-none transition
              hover:bg-primary-light/70
              focus:ring-2 focus:ring-primary-light
            "
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            View Current Resume
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

        ) : (

          <p className="text-sm text-muted">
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

        aria-label="Upload resume"

        className="
          w-full rounded-xl
          border border-dashed border-border bg-surface
          p-3 text-sm text-muted
          outline-none transition
          focus:border-primary focus:ring-2 focus:ring-primary-light
          file:mr-4 file:cursor-pointer file:rounded-lg file:border-0
          file:bg-primary-light file:px-4 file:py-2
          file:text-sm file:font-semibold file:text-primary
          hover:file:bg-primary-light/70
        "

      />





      {
        uploading && (

          <p
            role="status"
            aria-live="polite"
            className="flex items-center gap-2 text-sm font-medium text-muted"
          >
            <Loader2 className="h-4 w-4 animate-spin text-primary" aria-hidden="true" />
            Uploading resume...
          </p>

        )
      }




    </ProfileSection>

  );

}