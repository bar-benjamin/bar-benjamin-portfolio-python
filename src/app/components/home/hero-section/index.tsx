import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative hero-section overflow-hidden pt-35 md:pt-40 pb-12 lg:pb-30 xl:pt-52">
      <div className="container">
        <div className="lg:flex grid grid-cols-1 sm:grid-cols-2 gap-7 md:gap-4 items-center">
          <div className="flex flex-col gap-4 md:gap-7 max-w-2xl lg:w-[46%]">
            <div>
              <div className="flex items-center gap-6">
                <h1 className="xl:text-6xl 2xl:text-6xl">I&apos;m Bar</h1>
                <div className="wave">
                  <Image
                    src={"/images/home/banner/wave-icon.svg"}
                    alt="wave-icon"
                    width={62}
                    height={62}
                    className=""
                  />
                </div>
              </div>
              <h1 className="xl:text-6xl 2xl:text-6xl">AI-Native Backend Engineer</h1>
            </div>
            <p className="text-muted-foreground font-normal max-w-md xl:max-w-xl">
              I build backend microservices, ETL data pipelines, RAG workflows and AI agents that run in production.
            </p>
          </div>
          <Image
            src={"/images/home/banner/banner-img.png"}
            alt="Bar Binyamin engineering illustration"
            width={685}
            height={650}
            className="block lg:hidden"
          />
        </div>
      </div>
      <div className="absolute right-0 top-0 hidden h-auto w-1/2 lg:block 2xl:h-171.5 2xl:w-187.5">
        <Image
          src={"/images/home/banner/banner-img.png"}
          alt="Bar Binyamin engineering illustration"
          width={685}
          height={650}
          className="absolute right-0 top-0 z-1 object-contain"
        />
      </div>
    </section>
  );
};

export default HeroSection;
