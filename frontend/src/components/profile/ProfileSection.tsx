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
        space-y-5
        rounded-2xl border border-border
        bg-white p-6 shadow-sm
      "
    >

      <h2 className="text-xl font-bold text-ink">

        {title}

      </h2>


      {children}


    </section>

  );

}