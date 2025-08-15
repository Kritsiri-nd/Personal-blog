import myPhoto from "@/assets/myphoto1.jpg";
export function HeroSection() {
  return (
    <section className=" bg-white flex flex-col lg:flex-row items-center mx-10 my-10">
      <div className="max-w-7xl mx-auto w-full flex flex-col ">
        <p className="flex flex-col lg:text-[52px] text-[40px] font-bold lg:text-right text-center mr-5 text-[#26231E]">
          <span>Stay</span>
          <span>Informed,</span>
          <span>Stay Inspired</span>
        </p>
        <p className="mr-5 mt-5 text-[#26231E] lg:text-right text-center text-[16px] text-[#75716B] mb-10">
          Discover a World of Knowledge at Your Fingertips. Your Daily Dose of
          Inspiration and Information.
        </p>
      </div>
      <div>
        <img
          className="lg:w-160 w-80 lg:h-90 h-120 object-cover lg:rounded-lg rounded-full shadow-lg"
          src={myPhoto}
          alt="James. playing guitar"
        />
      </div>
      <div className="lg:ml-5 lg:text-left text-center max-w-7xl mx-auto w-full flex flex-col mt-10">
        <p className=" text-[#26231E] text-[12px] text-[#75716B]">-Author</p>
        <p className="  text-[#26231E] text-[24px] font-bold">Kritsiri N.</p>
        <p className=" mt-5 text-[#26231E] text-[16px] text-[#75716B]">
          I am a pet enthusiast and freelance writer who specializes in animal
          behavior and care. With a deep love for cats, I enjoy sharing insights
          on feline companionship and wellness.{" "}
        </p>
        <p className=" mt-5 text-[#26231E] text-[16px] text-[#75716B]">
          When i’m not writing, I spends time volunteering at my local animal
          shelter, helping cats find loving homes.
        </p>
      </div>
    </section>
  );
}