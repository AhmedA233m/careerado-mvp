export function getErrorMessage(
  error: unknown,
): string {


  if (error instanceof Error) {

    const message =
      error.message;



    if (
      message.includes(
        "Already applied",
      )
    ) {
      return "You have already applied for this job.";
    }



    if (
      message.includes(
        "Candidate profile required",
      )
    ) {
      return "Please complete your candidate profile before applying.";
    }



    if (
      message.toLowerCase().includes(
        "resume",
      )
    ) {
      return "Please upload a valid resume before applying.";
    }



    if (
      message.includes(
        "Invalid credentials",
      )
    ) {
      return "Email or password is incorrect.";
    }



    return message;

  }



  return "Something went wrong. Please try again.";

}   