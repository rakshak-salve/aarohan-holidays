import React from "react";
import HeadText from "../components/HeadText";
import InstagramEmbed from "../components/InstagramEmbed";
import heroImage from "../assects/aboutHero.jpg";
import Testimonial from "../components/Testimonial";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import TestimonialSkeleton from "../components/TestimonialSkeleton";
import { useQuery } from "@tanstack/react-query";

function AboutUs() {
  const { data, isSuccess } = useQuery({
    queryKey: ["home"],
    queryFn: () => {
      return fetch(process.env.REACT_APP_BASE_URL + "get_home")
        .then((res) => res.json())
        .then((res) => res);
    },
    staleTime: 900000,
    refetchInterval: 900000,
    refetchIntervalInBackground: true,
  });

  return (
    <div className="bg-gray-50 py-44">
      <HeadText title="About Us" subtitle="OUR STORY" />
      <div className="sm:mx-10 mx-4 -py-20">
        <div className="">
          <hr className="border mb-5" />
          <p className="text-center w-[75%] mx-auto opacity-95">
            Welcome to Aarohan Holidays, your gateway to unforgettable journeys
            and extraordinary adventures. At Aarohan Holidays, we believe travel
            is more than just visiting new places—it's about creating memories
            that last a lifetime. With our premier travel agency, you can embark
            on journeys that are meticulously planned and perfectly executed.
            <br />
          </p>
          <h3 className="text-4xl font-bold title-font text-gray-900 mb-2 text-center  tracking-tight md:text-5xl mt-24  capitalize  text-clip opacity-80">
            Our Vison
          </h3>
          <p className="text-center w-[75%] mx-auto opacity-95">
            We are at Aarohan Holidays a perfect Travel Partner for all your
            Travel Related services from Flight / Railway / Bus / Cruise
            bookings, as well we assist you on visa and passport services to
            personalized itineraries to expert guidance, we craft journeys
            tailored just for you.
          </p>
          <h3 className="text-4xl font-bold title-font text-gray-900 mb-2 text-center  tracking-tight md:text-5xl mt-24  capitalize  text-clip opacity-80">
            Our Mission
          </h3>
          <p className="text-center w-[75%] mx-auto opacity-95">
            <b>Our mission</b> is to craft personalized itineraries that cater
            to your unique preferences and desires. Whether you're seeking a
            serene beach getaway, an adventurous mountain trek, or a cultural
            city tour, our dedicated team is here to turn your travel dreams
            into reality. We take pride in offering seamless and enriching
            travel experiences that allow you to explore the world with
            confidence and ease.
          </p>
          <section class="text-gray-600 body-font">
            <div class="container  py-24 mx-auto">
              <hr className="border mt-5" />
              <h3 className="text-4xl font-bold title-font text-gray-900 mb-0 text-center  tracking-tight md:text-5xl py-12 capitalize  text-clip opacity-80">
                Why choose us?
              </h3>
              <hr className="border mb-5" />
              <div class="flex items-center lg:w-3/5 mx-auto border-b pb-10 mb-10 border-gray-200 sm:flex-row flex-col">
                <div class="sm:w-32 sm:h-32 h-20 w-20 sm:mr-10 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="64"
                    height="64"
                    className="bi bi-wallet fill-blue-800 opacity-80"
                    viewBox="0 0 16 16"
                  >
                    <path d="M0 3a2 2 0 0 1 2-2h13.5a.5.5 0 0 1 0 1H15v2a1 1 0 0 1 1 1v8.5a1.5 1.5 0 0 1-1.5 1.5h-12A2.5 2.5 0 0 1 0 12.5zm1 1.732V12.5A1.5 1.5 0 0 0 2.5 14h12a.5.5 0 0 0 .5-.5V5H2a2 2 0 0 1-1-.268M1 3a1 1 0 0 0 1 1h12V2H2a1 1 0 0 0-1 1" />
                  </svg>
                </div>
                <div class="flex-grow sm:text-left text-center mt-6 sm:mt-0">
                  <h2 class="text-gray-900 text-lg title-font font-medium mb-2">
                    AFFORDABLE PRICE
                  </h2>
                  <p class="leading-relaxed text-base">
                    At Aarohan, we believe that travel shouldn't come with a
                    hefty price tag. We are dedicated to providing you with
                    top-quality travel resources and experiences that won't
                    break the bank.
                  </p>
                </div>
              </div>
              <div class="flex items-center lg:w-3/5 mx-auto border-b pb-10 mb-10 border-gray-200 sm:flex-row flex-col">
                <div class="flex-grow sm:text-left text-center mt-6 sm:mt-0">
                  <h2 class="text-gray-900 text-lg title-font font-medium mb-2">
                    BEST DESTINATION
                  </h2>
                  <p class="leading-relaxed text-base">
                    At Aarohan, we are passionate about discovering and sharing
                    the most breathtaking destinations around the globe.
                  </p>
                </div>
                <div class="sm:w-32 sm:order-none order-first sm:h-32 h-20 w-20 sm:ml-10 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="64"
                    height="64"
                    class="bi bi-map fill-blue-800 opacity-80"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M15.817.113A.5.5 0 0 1 16 .5v14a.5.5 0 0 1-.402.49l-5 1a.5.5 0 0 1-.196 0L5.5 15.01l-4.902.98A.5.5 0 0 1 0 15.5v-14a.5.5 0 0 1 .402-.49l5-1a.5.5 0 0 1 .196 0L10.5.99l4.902-.98a.5.5 0 0 1 .415.103M10 1.91l-4-.8v12.98l4 .8zm1 12.98 4-.8V1.11l-4 .8zm-6-.8V1.11l-4 .8v12.98z"
                    />
                  </svg>
                </div>
              </div>
              <div class="flex items-center lg:w-3/5 mx-auto border-b pb-10 mb-10 border-gray-200 sm:flex-row flex-col">
                <div class="sm:w-32 sm:h-32 h-20 w-20 sm:mr-10 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="64"
                    height="64"
                    class="bi bi-person fill-blue-800 opacity-80"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
                  </svg>
                </div>
                <div class="flex-grow sm:text-left text-center mt-6 sm:mt-0">
                  <h2 class="text-gray-900 text-lg title-font font-medium mb-2">
                    PROFESSIONAL SERVICE
                  </h2>
                  <p class="leading-relaxed text-base ">
                    At Aarohan, we pride ourselves on offering professional
                    service that ensures a seamless and enjoyable experience for
                    every travel. Our commitment to excellence is reflected in
                    everything we do.
                  </p>
                </div>
              </div>
              <div class="flex items-center lg:w-3/5 mx-auto border-b pb-10 mb-10 border-gray-200 sm:flex-row flex-col">
                <div class="flex-grow sm:text-left text-center mt-6 sm:mt-0">
                  <h2 class="text-gray-900 text-lg title-font font-medium mb-2">
                    24 x 7 Assitance
                  </h2>
                  <p class="leading-relaxed text-base">
                    At Aarohan, we are always happy to assist you with any information at all times. We are also available on the weekends, so you can book your travel with us for a hassle free experience.
                  </p>
                </div>
                <div class="sm:w-32 sm:order-none order-first sm:h-32 h-20 w-20 sm:ml-10 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="bi bi-person fill-blue-800 opacity-80"
                    viewBox="0 0 128 128"
                  >
                    <path d="M81.751 84.442 75.508 98.65l-2.289-7.031A31.828 31.828 0 0 1 64 92.974c-17.54 0-31.812-14.272-31.812-31.812S46.46 29.35 64 29.35v6.408c-14.006 0-25.404 11.397-25.404 25.404S49.994 86.566 64 86.566c2.481 0 4.907-.348 7.241-1.053l-2.115-6.509 12.625 5.438zM71.468 30.137a24.31 24.31 0 0 0-2.066-.408l-.962 6.336c.5.076 1.01.177 1.517.299l1.511-6.227zm19.777 48.289-5.68-2.966a31.73 31.73 0 0 0 1.449-3.217l5.974 2.321a38.713 38.713 0 0 1-1.743 3.862zm3.072-7.827-6.163-1.755c.334-1.173.609-2.344.815-3.479l6.304 1.151a43.39 43.39 0 0 1-.956 4.083zm1.469-8.36-6.401-.307c.013-.265.019-.523.019-.772 0-.835-.055-1.691-.164-2.544l6.356-.81a26.6 26.6 0 0 1 .215 3.354c.001.349-.007.709-.025 1.079zm-7.232-6.952a25.776 25.776 0 0 0-1.167-3.251l5.875-2.558a32.485 32.485 0 0 1 1.456 4.057l-6.164 1.752zm-2.757-6.355a29.482 29.482 0 0 0-1.958-2.905l5.096-3.886a36.44 36.44 0 0 1 2.38 3.532l-5.518 3.259zm-4.243-5.566a28.82 28.82 0 0 0-2.575-2.362l4.037-4.977a35.5 35.5 0 0 1 3.143 2.884l-4.605 4.455zm-5.396-4.364a23.425 23.425 0 0 0-3.028-1.574l2.523-5.891a29.997 29.997 0 0 1 3.858 2.003l-3.353 5.462zm11.333 44.852-4.642-4.418c.31-.325.626-.702.94-1.118l5.119 3.854a19.054 19.054 0 0 1-1.417 1.682zm-34.307-14.51c.498 0 .886-.088 1.165-.264.278-.176.417-.505.417-.989s-.139-.813-.417-.989c-.279-.175-.667-.264-1.165-.264h-4.328c.131-.468.351-.937.659-1.406.308-.468.762-1.003 1.362-1.604l1.824-1.823c.659-.66 1.145-1.348 1.461-2.066a5.362 5.362 0 0 0 .472-2.175c0-1.421-.388-2.483-1.164-3.185-.777-.704-1.897-1.055-3.361-1.055-.645 0-1.224.099-1.736.297a3.663 3.663 0 0 0-1.296.824 3.6 3.6 0 0 0-.813 1.263 4.417 4.417 0 0 0-.286 1.615c0 .19.018.381.055.571.036.19.102.363.198.517.095.154.231.282.406.384.176.103.403.154.681.154.337 0 .637-.099.901-.297s.409-.517.439-.956c.059-.659.195-1.183.407-1.571.213-.388.597-.583 1.154-.583.497 0 .867.18 1.109.539.241.358.362.839.362 1.438 0 .293-.03.571-.088.835a3.15 3.15 0 0 1-.297.791 5.334 5.334 0 0 1-.582.856c-.249.308-.564.653-.945 1.033l-1.033 1.033a11.372 11.372 0 0 0-1.472 1.768 10.86 10.86 0 0 0-.901 1.626 6.758 6.758 0 0 0-.45 1.384 5.665 5.665 0 0 0-.122 1.043c0 .44.106.758.319.956.212.198.538.297.977.297h6.088zm7.975-1.318c0 .557.121.964.362 1.219.242.257.568.384.978.384.41 0 .736-.128.978-.384.241-.256.362-.662.362-1.219v-1.845h.505c.264 0 .531-.084.802-.253.271-.168.407-.472.407-.911 0-.44-.136-.744-.407-.912a1.508 1.508 0 0 0-.802-.253h-.504v-9.074c0-.381-.114-.706-.341-.978-.227-.27-.611-.406-1.153-.406-.498 0-.868.066-1.109.198-.241.131-.472.425-.692.879l-4.285 8.942c-.293.63-.439 1.151-.439 1.56 0 .454.139.77.417.945.278.176.673.264 1.186.264h3.735v1.844zm0-4.174h-2.966l2.922-6.349h.044v6.349zm5.01 4.306c-.089.22-.132.477-.132.769 0 .249.106.443.319.582.212.139.457.209.736.209.292 0 .545-.096.758-.286.212-.19.369-.417.472-.681l5.031-14.039c.088-.219.132-.476.132-.769a.66.66 0 0 0-.319-.582 1.316 1.316 0 0 0-.736-.209c-.293 0-.546.096-.758.286a1.74 1.74 0 0 0-.472.681l-5.031 14.039zm13.885-11.71c-.351.601-.692 1.26-1.022 1.978a37.76 37.76 0 0 0-.933 2.219 43.671 43.671 0 0 0-.802 2.263c-.242.747-.454 1.45-.637 2.11-.183.659-.323 1.26-.417 1.801-.096.542-.143.974-.143 1.296 0 .425.103.783.308 1.076.206.293.55.439 1.033.439.484 0 .861-.135 1.132-.406s.428-.641.472-1.109c.089-.879.242-1.827.462-2.846.219-1.017.479-2.028.78-3.032s.626-1.963.978-2.879a25.29 25.29 0 0 1 1.054-2.406c.206-.395.367-.71.484-.945.117-.234.201-.425.253-.571.051-.146.084-.256.098-.329s.022-.139.022-.198c0-.454-.121-.751-.363-.89-.241-.139-.589-.208-1.043-.208h-6.745c-.249 0-.461.044-.637.131a1.268 1.268 0 0 0-.428.341c-.11.139-.19.286-.241.44a1.338 1.338 0 0 0-.077.428c0 .117.025.253.077.407.051.154.131.296.241.428.11.131.253.241.428.329.176.089.388.132.637.132h5.029z" />
                  </svg>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section class="text-gray-600 body-font">
          <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
            <div class="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
              <img
                class="object-cover object-center rounded"
                alt="hero"
                src={heroImage}
              />
            </div>
            <div class="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
              <h1 class="title-font sm:text-4xl text-3xl  font-bold text-opacity-80 text-gray-900  text-center w-full">
                CALLBACK FOR MORE
                <br class="hidden lg:inline-block" />
                <p class="mb-8 text-base leading-relaxed font-semibold mx-auto text-center text-opacity-75 my-2">
                  GO TRAVEL.DISCOVER. REMEMBER US!!
                </p>
              </h1>
              <section className="text-gray-600 body-font w-full h-auto">
                <div className="container  mx-auto  w-full">
                  <div className="flex flex-wrap -m-4 text-center justify-between items-stretch">
                    <div className="p-4 md:w-1/2 sm:w-1/2 w-full h-auto">
                      <div className="border-2 border-gray-200 px-4 py-6 rounded-lg h-full">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          className="text-blue-800 text-opacity-80 w-12 h-12 mb-3 inline-block"
                          viewBox="0 0 16 16"
                        >
                          <path d="M11.354 6.354a.5.5 0 0 0-.708-.708L8 8.293 6.854 7.146a.5.5 0 1 0-.708.708l1.5 1.5a.5.5 0 0 0 .708 0z" />
                          <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                        </svg>
                        <h2 className="title-font font-medium text-3xl text-gray-900">
                          20+
                        </h2>
                        <p className="leading-relaxed text-sm font-semibold">
                          Pakages
                        </p>
                      </div>
                    </div>
                    <div className="p-4 md:w-1/2 sm:w-1/2 w-full">
                      <div className="border-2 border-gray-200 px-4 py-6 rounded-lg h-full">
                        <svg
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          className="text-blue-800 text-opacity-80 w-12 h-12 mb-3 inline-block"
                          viewBox="0 0 24 24"
                        >
                          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"></path>
                          <circle cx="9" cy="7" r="4"></circle>
                          <path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75"></path>
                        </svg>
                        <h2 className="title-font font-medium text-3xl text-gray-900">
                          1.3K+
                        </h2>
                        <p className="leading-relaxed text-sm font-semibold">
                          Happy customer
                        </p>
                      </div>
                    </div>
                    <div className="p-4 md:w-1/2 sm:w-1/2 w-full">
                      <div className="border-2 border-gray-200 px-4 py-6 rounded-lg h-full">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          className="text-blue-800 text-opacity-80 w-12 h-12 mb-3 inline-block"
                          viewBox="0 0 16 16"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M15.817.113A.5.5 0 0 1 16 .5v14a.5.5 0 0 1-.402.49l-5 1a.5.5 0 0 1-.196 0L5.5 15.01l-4.902.98A.5.5 0 0 1 0 15.5v-14a.5.5 0 0 1 .402-.49l5-1a.5.5 0 0 1 .196 0L10.5.99l4.902-.98a.5.5 0 0 1 .415.103M10 1.91l-4-.8v12.98l4 .8zm1 12.98 4-.8V1.11l-4 .8zm-6-.8V1.11l-4 .8v12.98z"
                          />
                        </svg>
                        <h2 className="title-font font-medium text-3xl text-gray-900">
                          100+
                        </h2>
                        <p className="leading-relaxed text-sm font-semibold">
                          Destinations
                        </p>
                      </div>
                    </div>
                    <div className="p-4 md:w-1/2 sm:w-1/2 w-full">
                      <div className="border-2 border-gray-200 px-4 py-6 rounded-lg h-full">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          className="text-blue-800 text-opacity-80 w-12 h-12 mb-3 inline-block"
                          viewBox="0 0 16 16"
                        >
                          <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                          <path
                            fill-rule="evenodd"
                            d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"
                          />
                        </svg>
                        <h2 className="title-font font-medium text-3xl text-gray-900">
                          46+
                        </h2>
                        <p className="leading-relaxed text-sm font-semibold">
                          Self Crafted Pakages
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </section>
      </div>
      {/* reviews */}
      <section className="text-gray-600   body-font">
        <div className="px-5 py-24 mx-auto my-auto">
          <h1 className="text-4xl font-bold title-font text-gray-900 mb-12 text-center  tracking-tight md:text-6xl capitalize  text-clip opacity-80 ">
            Testimonials
          </h1>
          <div className="flex flex-wrap -m-4 my-8">
            <Swiper
              spaceBetween={30}
              loop={true}
              centeredSlides={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                  centeredSlides: false,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 40,
                },
                1024: {
                  slidesPerView: 2,
                  spaceBetween: 50,
                },
              }}
              modules={[Autoplay, Pagination, Navigation]}
            >
              {isSuccess
                ? data?.testimonials.map((e, index) => {
                    return (
                      <SwiperSlide>
                        <Testimonial key={index} data={e} />
                      </SwiperSlide>
                    );
                  })
                : [0, 1, 2, 3, 4, 5, 6].map((e, index) => {
                    return (
                      <SwiperSlide>
                        <TestimonialSkeleton key={index} data={e} />
                      </SwiperSlide>
                    );
                  })}
            </Swiper>
          </div>
          <div className="flex flex-wrap -m-4 my-8">
            <Swiper
              spaceBetween={30}
              loop={true}
              centeredSlides={false}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
                reverseDirection: true,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                  centeredSlides: false,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 40,
                },
                1024: {
                  slidesPerView: 2,
                  spaceBetween: 50,
                },
              }}
              modules={[Autoplay, Pagination, Navigation]}
            >
              {isSuccess
                ? data?.testimonials2.map((e, index) => {
                    return (
                      <SwiperSlide>
                        <Testimonial key={index} data={e} />
                      </SwiperSlide>
                    );
                  })
                : [0, 1, 2, 3, 4, 5, 6].map((e, index) => {
                    return (
                      <SwiperSlide>
                        <TestimonialSkeleton key={index} data={e} />
                      </SwiperSlide>
                    );
                  })}
            </Swiper>
          </div>
        </div>
      </section>
      <InstagramEmbed />
    </div>
  );
}

export default AboutUs;
