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

export default function EducationCard({ education }: EducationCardProps) {
  return (
    <Card>
      <h2 className="text-xl font-bold text-ink">Education</h2>

      {education.length === 0 ? (
        <p className="mt-3 text-muted">No education added</p>
      ) : (
        <div className="mt-4 space-y-4">
          {education.map((item, index) => (
            <div key={index} className="border border-border rounded-lg p-4">
              <h3 className="font-bold text-ink">{item.degree}</h3>

              <p className="text-ink">{item.institution}</p>

              {item.field_of_study && <p className="text-muted">{item.field_of_study}</p>}

              {(item.start_year || item.end_year) && (
                <p className="text-sm text-muted mt-2">
                  {item.start_year || ""} - {item.end_year || ""}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}