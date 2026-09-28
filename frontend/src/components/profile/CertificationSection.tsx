import type React from "react";

import ProfileSection from "./ProfileSection";

import type {
  Certification,
} from "../../features/candidateDetails/types";


interface Props {

  certifications: Certification[];

  certificationForm: {
    name: string;
    issuer: string;
    issued_year: string;
  };

  setCertificationForm: React.Dispatch<
    React.SetStateAction<{
      name: string;
      issuer: string;
      issued_year: string;
    }>
  >;

  onAddCertification: () => void;

  onDeleteCertification: (
    id: number,
  ) => void;

}



export default function CertificationSection({

  certifications,

  certificationForm,

  setCertificationForm,

  onAddCertification,

  onDeleteCertification,

}: Props) {


  return (

    <ProfileSection
      title="Certifications"
    >


      <div className="space-y-4">


        {
          certifications.map(
            (item) => (

              <div
                key={item.id}
                className="
                  border
                  rounded
                  p-4
                  space-y-2
                "
              >


                <p className="font-bold">
                  {item.name}
                </p>



                {
                  item.issuer && (

                    <p>
                      {item.issuer}
                    </p>

                  )
                }




                {
                  item.issued_year && (

                    <p>
                      {item.issued_year}
                    </p>

                  )
                }




                <button
                  type="button"
                  onClick={() =>
                    onDeleteCertification(
                      item.id,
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
        }





        <input
          placeholder="Certification name"
          value={
            certificationForm.name
          }
          onChange={(e) =>
            setCertificationForm({
              ...certificationForm,
              name:
                e.target.value,
            })
          }
          className="
            border
            rounded
            p-3
            w-full
          "
        />





        <input
          placeholder="Issuer"
          value={
            certificationForm.issuer
          }
          onChange={(e) =>
            setCertificationForm({
              ...certificationForm,
              issuer:
                e.target.value,
            })
          }
          className="
            border
            rounded
            p-3
            w-full
          "
        />





        <input
          placeholder="Issued year"
          type="number"
          value={
            certificationForm.issued_year
          }
          onChange={(e) =>
            setCertificationForm({
              ...certificationForm,
              issued_year:
                e.target.value,
            })
          }
          className="
            border
            rounded
            p-3
            w-full
          "
        />





        <button
          type="button"
          onClick={onAddCertification}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-4
            py-2
            rounded-lg
          "
        >
          Add Certification
        </button>


      </div>


    </ProfileSection>

  );

}