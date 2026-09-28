import {
  useEffect,
  useState,
  type FormEvent,
} from "react";


import {
  useNavigate,
} from "react-router-dom";


import {
  useAuth,
} from "../features/auth/AuthContext";


import {
  createCompany,
  getCompany,
  updateCompany,
} from "../features/companies/api";


import type {
  Company,
} from "../features/companies/types";


import {
  getErrorMessage,
} from "../utils/error";


import Card from "../components/ui/Card";

import LoadingState from "../components/ui/LoadingState";

import PageContainer from "../components/layout/PageContainer";

import Button from "../components/ui/Button";




import {
  Check,
  Globe2,
  MapPin,
  Sparkles,
} from "lucide-react";






const industries = [
  "Technology",
  "Healthcare",
  "Finance",
  "Education",
  "Retail",
  "Other",
];







export default function CompanyProfile() {



  const {
    token,
  } = useAuth();




  const navigate =
    useNavigate();






  const [
    company,
    setCompany,
  ] = useState<Company | null>(
    null,
  );






  const [
    name,
    setName,
  ] = useState("");




  const [
    description,
    setDescription,
  ] = useState("");




  const [
    industry,
    setIndustry,
  ] = useState("");




  const [
    location,
    setLocation,
  ] = useState("");





  const [
    loading,
    setLoading,
  ] = useState(true);






  const [
    saving,
    setSaving,
  ] = useState(false);






  const [
    message,
    setMessage,
  ] = useState("");






  const [
    error,
    setError,
  ] = useState("");






  const completion =
    [
      name,
      description,
      industry,
      location,
    ]
      .filter(Boolean)
      .length * 25;







  useEffect(() => {


    async function loadCompany() {


      if (!token) {
        return;
      }




      try {


        const data =
          await getCompany(
            token,
          );



        setCompany(
          data,
        );



        setName(
          data.name,
        );



        setDescription(
          data.description ?? "",
        );



        setIndustry(
          data.industry ?? "",
        );



        setLocation(
          data.location ?? "",
        );



      } catch(error) {


        setError(
          getErrorMessage(error),
        );


      } finally {


        setLoading(false);


      }


    }



    loadCompany();



  }, [
    token,
  ]);








  async function handleSubmit(
    event: FormEvent,
  ) {


    event.preventDefault();



    if (!token) {
      return;
    }




    setSaving(true);

    setError("");

    setMessage("");




    const payload = {


      name,


      description:
        description || null,


      industry:
        industry || null,


      location:
        location || null,


    };





    try {


      const savedCompany =
        company

          ? await updateCompany(
              token,
              payload,
            )

          : await createCompany(
              token,
              payload,
            );




      setCompany(
        savedCompany,
      );




      setMessage(
        company
          ? "Company updated successfully."
          : "Company created successfully.",
      );





      if (!company) {


        setTimeout(() => {


          navigate(
            "/employer/jobs/create",
          );


        },1200);


      }




    } catch(error) {


      setError(
        getErrorMessage(error),
      );



    } finally {


      setSaving(false);


    }


  }







  if (loading) {


    return (


      <PageContainer>


        <LoadingState
          message="Loading company profile..."
        />


      </PageContainer>


    );


  }

    return (

    <PageContainer>


      <div
        className="
          max-w-7xl
          mx-auto
          space-y-8
        "
      >




        <section
          className="
            flex
            flex-col
            gap-6
            lg:flex-row
            lg:items-end
            lg:justify-between
          "
        >



          <div>


            <p
              className="
                text-sm
                font-semibold
                text-blue-700
              "
            >

              Employer workspace

            </p>




            <h1
              className="
                mt-2
                text-4xl
                font-bold
                tracking-tight
                text-gray-900
              "
            >

              {
                company
                  ? "Company Profile"
                  : "Create your company"
              }


            </h1>




            <p
              className="
                mt-3
                max-w-2xl
                text-gray-600
              "
            >

              {
                company

                  ? "Keep your company information updated to attract qualified candidates."

                  : "Complete your company profile before publishing job opportunities."
              }


            </p>


          </div>






          <Card
            className="
              w-full
              lg:max-w-sm
              p-5
            "
          >


            <div
              className="
                flex
                justify-between
                mb-3
              "
            >


              <span
                className="
                  text-sm
                  font-semibold
                  text-gray-700
                "
              >

                Profile completion

              </span>



              <span
                className="
                  text-sm
                  font-bold
                  text-blue-700
                "
              >

                {completion}%

              </span>



            </div>





            <div
              className="
                h-2
                bg-gray-100
                rounded-full
                overflow-hidden
              "
            >


              <div
                className="
                  h-full
                  bg-blue-600
                  rounded-full
                  transition-all
                "
                style={{
                  width:`${completion}%`,
                }}
              />


            </div>



            <p
              className="
                mt-3
                text-xs
                text-gray-500
              "
            >

              {
                completion === 100

                  ? "Your profile is ready to attract candidates."

                  : "Add the essentials to make your company stand out."
              }


            </p>



          </Card>



        </section>








        {
          error && (

            <Card
              className="
                border-red-200
                bg-red-50
              "
            >

              <p
                className="
                  text-red-700
                "
              >

                {error}

              </p>


            </Card>


          )
        }









        <div
          className="
            grid
            gap-6
            lg:grid-cols-[1.4fr_0.8fr]
          "
        >







          <Card
            className="
              p-6
              sm:p-8
            "
          >



            <form

              onSubmit={handleSubmit}

              className="
                space-y-7
              "

            >




              <div>


                <h2
                  className="
                    text-xl
                    font-bold
                    text-gray-900
                  "
                >

                  Company information

                </h2>



                <p
                  className="
                    mt-1
                    text-sm
                    text-gray-500
                  "
                >

                  Help candidates understand who you are and what you do.

                </p>



              </div>









              <div>


                <label
                  className="
                    block
                    text-sm
                    font-semibold
                    text-gray-700
                    mb-2
                  "
                >

                  Company Name

                </label>




                <input

                  type="text"

                  value={name}

                  onChange={(event)=>
                    setName(
                      event.target.value,
                    )
                  }

                  required

                  placeholder="e.g. Careerado Technologies"

                  className="
                    w-full
                    rounded-xl
                    border
                    border-gray-200
                    px-4
                    py-3
                    text-sm
                    outline-none
                    transition
                    focus:border-blue-500
                    focus:ring-4
                    focus:ring-blue-100
                  "

                />


              </div>









              <div>


                <label
                  className="
                    block
                    text-sm
                    font-semibold
                    text-gray-700
                    mb-2
                  "
                >

                  Company Description

                </label>




                <textarea

                  value={description}

                  onChange={(event)=>
                    setDescription(
                      event.target.value,
                    )
                  }


                  rows={6}


                  placeholder="
                    Tell candidates about your mission,
                    culture and team...
                  "


                  className="
                    w-full
                    resize-none
                    rounded-xl
                    border
                    border-gray-200
                    px-4
                    py-3
                    text-sm
                    outline-none
                    transition
                    focus:border-blue-500
                    focus:ring-4
                    focus:ring-blue-100
                  "

                />



              </div>
              
              <div
                className="
                  grid
                  gap-6
                  sm:grid-cols-2
                "
              >




                <div>


                  <label
                    className="
                      block
                      text-sm
                      font-semibold
                      text-gray-700
                      mb-2
                    "
                  >

                    Industry

                  </label>





                  <select


                    value={industry}


                    onChange={(event)=>
                      setIndustry(
                        event.target.value,
                      )
                    }



                    className="
                      w-full
                      rounded-xl
                      border
                      border-gray-200
                      bg-white
                      px-4
                      py-3
                      text-sm
                      outline-none
                      transition
                      focus:border-blue-500
                      focus:ring-4
                      focus:ring-blue-100
                    "


                  >


                    <option value="">

                      Select industry

                    </option>



                    {
                      industries.map(
                        (item)=>(
                          <option
                            key={item}
                            value={item}
                          >

                            {item}

                          </option>
                        ),
                      )
                    }



                  </select>



                </div>








                <div>


                  <label
                    className="
                      block
                      text-sm
                      font-semibold
                      text-gray-700
                      mb-2
                    "
                  >

                    Location

                  </label>





                  <div
                    className="
                      relative
                    "
                  >


                    <MapPin
                      className="
                        absolute
                        left-4
                        top-3.5
                        size-4
                        text-gray-400
                      "
                    />



                    <input


                      value={location}


                      onChange={(event)=>
                        setLocation(
                          event.target.value,
                        )
                      }



                      placeholder="City, Country"



                      className="
                        w-full
                        rounded-xl
                        border
                        border-gray-200
                        pl-11
                        pr-4
                        py-3
                        text-sm
                        outline-none
                        transition
                        focus:border-blue-500
                        focus:ring-4
                        focus:ring-blue-100
                      "



                    />



                  </div>



                </div>



              </div>









              <Button


                type="submit"


                disabled={saving}



                className="
                  bg-blue-600
                  hover:bg-blue-700
                  px-8
                "


              >


                {
                  saving

                    ? "Saving..."

                    : company

                      ? "Save Changes"

                      : "Create Company Profile"
                }



              </Button>







            </form>



          </Card>









          <aside

            className="
              space-y-6
            "

          >







            <Card
              className="
                overflow-hidden
                p-0
              "
            >



              <div
                className="
                  h-24
                  bg-gradient-to-br
                  from-blue-600
                  to-indigo-700
                "
              />




              <div
                className="
                  px-6
                  pb-6
                "
              >



                <div
                  className="
                    -mt-10
                    flex
                    size-20
                    items-center
                    justify-center
                    rounded-2xl
                    border-4
                    border-white
                    bg-gray-100
                    text-xl
                    font-bold
                    text-blue-700
                    shadow-sm
                  "
                >


                  {
                    name

                      ? name
                          .trim()
                          .slice(0,2)
                          .toUpperCase()

                      : "CO"
                  }



                </div>






                <div
                  className="
                    mt-5
                    flex
                    flex-wrap
                    items-center
                    gap-2
                  "
                >


                  <h2
                    className="
                      text-xl
                      font-bold
                    "
                  >

                    {
                      name ||
                      "Your Company"
                    }


                  </h2>



                  {
                    industry && (

                      <span
                        className="
                          rounded-full
                          bg-blue-50
                          px-3
                          py-1
                          text-xs
                          font-semibold
                          text-blue-700
                        "
                      >

                        {industry}

                      </span>


                    )
                  }



                </div>







                <div
                  className="
                    mt-4
                    space-y-2
                    text-sm
                    text-gray-500
                  "
                >


                  <p
                    className="
                      flex
                      items-center
                      gap-2
                    "
                  >

                    <MapPin
                      className="
                        size-4
                      "
                    />


                    {
                      location ||
                      "Company location"
                    }


                  </p>




                  <p
                    className="
                      flex
                      items-center
                      gap-2
                    "
                  >


                    <Globe2
                      className="
                        size-4
                      "
                    />


                    Public company profile


                  </p>


                </div>







                <p
                  className="
                    mt-5
                    border-t
                    border-gray-100
                    pt-5
                    text-sm
                    leading-6
                    text-gray-600
                  "
                >


                  {
                    description ||

                    "Your company story will appear here once you add a description."
                  }



                </p>




              </div>



            </Card>









            <Card
              className="
                border-blue-100
                bg-blue-50
              "
            >



              <div
                className="
                  mb-4
                  flex
                  size-10
                  items-center
                  justify-center
                  rounded-xl
                  bg-white
                  text-blue-600
                  shadow-sm
                "
              >


                <Sparkles
                  className="
                    size-5
                  "
                />


              </div>





              <h2
                className="
                  font-bold
                "
              >

                Make a strong first impression

              </h2>





              <p
                className="
                  mt-2
                  text-sm
                  leading-6
                  text-gray-600
                "
              >

                Complete your company profile so candidates can quickly understand your team and opportunities.

              </p>



            </Card>





          </aside>






        </div>








        {
          message && (

            <div
              className="
                flex
                items-center
                gap-3
                rounded-xl
                border
                border-green-200
                bg-green-50
                px-4
                py-3
                text-sm
                font-medium
                text-green-700
              "
            >

              <Check
                className="
                  size-4
                "
              />

              {message}


            </div>


          )
        }





      </div>



    </PageContainer>


  );


}