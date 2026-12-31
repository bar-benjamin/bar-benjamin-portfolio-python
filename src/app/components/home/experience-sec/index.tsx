import React from "react";

const ExperienceSec = () => {
  const experiences = [
    {
      year: "2026 - Present",
      title: "AI-Native Backend Engineer",
      company: "Elbit Systems",
      type: "Fulltime",
      description:
        "Develop FastAPI microservices and REST APIs, shipping backend features end-to-end with other engineers. Developed ETL pipelines that validate, normalize and load REST API data into vector databases, cutting ingestion time by 25%. Reduced LLM token usage by 33% and improved answer accuracy across RAG and AI agent services with structured data catalogs, comparison-ready indexing schemas and leaner system prompts.",
    },
    {
      year: "2023 - 2024",
      title: "Software Engineer",
      company: "JFrog",
      type: "Fulltime",
      description:
        "Cut open support tickets by 18% with a platform that centralized engineering knowledge. Designed a REST API with JWT authentication for 700+ internal users, and reduced response times by 20% by optimizing database queries. Deployed services to GCP App Engine with GitHub Actions, using test-driven development in a six-person engineering team.",
    },
  ];

  return (
    <section>
      <div className="py-16 md:py-32">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16">
            <h2>Experience</h2>
            <p className="text-xl text-primary">( 02 )</p>
          </div>

          <div className="space-y-7 md:space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 md:gap-4 xl:gap-8 items-start relative"
              >
                <div className="">
                  <h3 className="font-bold mb-2 text-black">{exp.year}</h3>
                  <h4 className="text-lg font-normal">{exp.title}</h4>
                </div>

                <div className=" relative">
                  {index < experiences.length && (
                    <div
                      className={`absolute left-0 top-3 w-px ${index < experiences.length - 1 ? "h-40" : "h-30"} bg-muted`}
                    ></div>
                  )}

                  <div className="no-print absolute left-0 top-0 transform -translate-x-1/2">
                    <div
                      className={`no-print w-3.5 h-3.5 rounded-full border-1 bg-white flex items-center justify-center ${
                        index === 0 ? "border-primary" : "border-black"
                      }`}
                    >
                      {index === 0 && (
                        <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      )}
                    </div>
                  </div>

                  <div className="pl-4 lg:pl-7">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl text-black font-normal">
                        {exp.company}
                      </span>
                    </div>
                    <p className="text-base font-normal">{exp.type}</p>
                  </div>
                </div>

                <div className="pl-8 sm:pl-0">
                  <p className="leading-relaxed text-base">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSec;
