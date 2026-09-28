interface ProfileSectionProps {

  title: string;

  children: React.ReactNode;

}



export default function ProfileSection(
  {
    title,
    children,
  }: ProfileSectionProps
) {


  return (

    <section
      className="
        border
        rounded-xl
        p-6
        space-y-4
        bg-white
      "
    >

      <h2
        className="
          text-xl
          font-bold
        "
      >

        {title}

      </h2>


      {children}


    </section>

  );

}