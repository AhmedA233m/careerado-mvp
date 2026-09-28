import Card from "../ui/Card";
import Badge from "../ui/Badge";


interface ApplicationStatusCardProps {

  status:
    | "submitted"
    | "reviewing"
    | "accepted"
    | "rejected";

}



function formatStatus(
  status: string,
) {

  return (
    status.charAt(0).toUpperCase()
    +
    status.slice(1)
  );

}




export default function ApplicationStatusCard({
  status,
}: ApplicationStatusCardProps) {


  return (

    <Card>


      <h2 className="text-xl font-bold">
        Application Status
      </h2>



      <div className="mt-4">

        <Badge>
          {formatStatus(status)}
        </Badge>

      </div>



    </Card>

  );

}