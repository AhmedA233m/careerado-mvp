import type React from "react";

import { Award, Plus, Trash2 } from "lucide-react";

import ProfileSection from "./ProfileSection";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

import type { Certification } from "../../features/candidateDetails/types";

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
  onDeleteCertification: (id: number) => void;
}

const labelClass = "block text-sm font-medium text-ink";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary-light";

export default function CertificationSection({
  certifications,
  certificationForm,
  setCertificationForm,
  onAddCertification,
  onDeleteCertification,
}: Props) {
  return (
    <ProfileSection title="Certifications">
      <div className="space-y-5">
        {certifications.length === 0 && (
          <p className="rounded-xl border border-dashed border-border bg-surface px-4 py-6 text-center text-sm text-muted">
            No certifications added yet.
          </p>
        )}

        {certifications.length > 0 && (
          <div className="space-y-3">
            {certifications.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-4 rounded-xl border border-border bg-white p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="break-words font-semibold text-ink">{item.name}</p>

                  {item.issuer && (
                    <p className="mt-0.5 break-words text-sm text-muted">{item.issuer}</p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {item.issued_year && <Badge variant="outline">{item.issued_year}</Badge>}

                  <button
                    type="button"
                    onClick={() => onDeleteCertification(item.id)}
                    className="rounded-lg p-2 text-muted outline-none transition hover:bg-danger-bg hover:text-danger focus:ring-2 focus:ring-danger-bg"
                    aria-label={`Delete certification ${item.name}`}
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-4 rounded-xl bg-surface p-4 sm:p-5">
          <h3 className="text-sm font-semibold text-ink">Add a certification</h3>

          <label className={labelClass}>
            Certification name
            <input
              placeholder="Certification name"
              value={certificationForm.name}
              onChange={(e) =>
                setCertificationForm({ ...certificationForm, name: e.target.value })
              }
              className={inputClass}
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-[1fr_10rem]">
            <label className={labelClass}>
              Issuer
              <input
                placeholder="Issuer"
                value={certificationForm.issuer}
                onChange={(e) =>
                  setCertificationForm({ ...certificationForm, issuer: e.target.value })
                }
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Issued year
              <input
                placeholder="Issued year"
                type="number"
                value={certificationForm.issued_year}
                onChange={(e) =>
                  setCertificationForm({ ...certificationForm, issued_year: e.target.value })
                }
                className={inputClass}
              />
            </label>
          </div>

          <div className="flex justify-end">
            <Button type="button" onClick={onAddCertification}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Certification
            </Button>
          </div>
        </div>
      </div>
    </ProfileSection>
  );
}