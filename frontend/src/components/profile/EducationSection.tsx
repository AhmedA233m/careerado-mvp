import type React from "react";

import { GraduationCap, Plus, Trash2 } from "lucide-react";

import ProfileSection from "./ProfileSection";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

import type { Education } from "../../features/candidateDetails/types";

interface Props {
  education: Education[];
  educationForm: {
    institution: string;
    degree: string;
    field_of_study: string;
    start_year: string;
    end_year: string;
  };
  setEducationForm: React.Dispatch<
    React.SetStateAction<{
      institution: string;
      degree: string;
      field_of_study: string;
      start_year: string;
      end_year: string;
    }>
  >;
  onAddEducation: () => void;
  onDeleteEducation: (id: number) => void;
}

const labelClass = "block text-sm font-medium text-ink";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary-light";

export default function EducationSection({
  education,
  educationForm,
  setEducationForm,
  onAddEducation,
  onDeleteEducation,
}: Props) {
  return (
    <ProfileSection title="Education">
      <div className="space-y-5">
        {education.length === 0 && (
          <p className="rounded-xl border border-dashed border-border bg-surface px-4 py-6 text-center text-sm text-muted">
            No education added yet.
          </p>
        )}

        {education.length > 0 && (
          <div className="space-y-3">
            {education.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-4 rounded-xl border border-border bg-white p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="break-words font-semibold text-ink">{item.degree}</p>

                  <p className="mt-0.5 break-words text-sm text-ink">{item.institution}</p>

                  {item.field_of_study && (
                    <p className="mt-0.5 break-words text-sm text-muted">{item.field_of_study}</p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {item.start_year && (
                    <Badge variant="outline">
                      {item.start_year} - {item.end_year || "Present"}
                    </Badge>
                  )}

                  <button
                    type="button"
                    onClick={() => onDeleteEducation(item.id)}
                    className="rounded-lg p-2 text-muted outline-none transition hover:bg-danger-bg hover:text-danger focus:ring-2 focus:ring-danger-bg"
                    aria-label={`Delete education ${item.degree}`}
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
          <h3 className="text-sm font-semibold text-ink">Add education</h3>

          <label className={labelClass}>
            Institution
            <input
              placeholder="Institution"
              value={educationForm.institution}
              onChange={(e) =>
                setEducationForm({ ...educationForm, institution: e.target.value })
              }
              className={inputClass}
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>
              Degree
              <input
                placeholder="Degree"
                value={educationForm.degree}
                onChange={(e) => setEducationForm({ ...educationForm, degree: e.target.value })}
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Field of study
              <input
                placeholder="Field of study"
                value={educationForm.field_of_study}
                onChange={(e) =>
                  setEducationForm({ ...educationForm, field_of_study: e.target.value })
                }
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Start year
              <input
                placeholder="Start year"
                type="number"
                value={educationForm.start_year}
                onChange={(e) =>
                  setEducationForm({ ...educationForm, start_year: e.target.value })
                }
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              End year
              <input
                placeholder="End year"
                type="number"
                value={educationForm.end_year}
                onChange={(e) => setEducationForm({ ...educationForm, end_year: e.target.value })}
                className={inputClass}
              />
            </label>
          </div>

          <div className="flex justify-end">
            <Button type="button" onClick={onAddEducation}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Education
            </Button>
          </div>
        </div>
      </div>
    </ProfileSection>
  );
}