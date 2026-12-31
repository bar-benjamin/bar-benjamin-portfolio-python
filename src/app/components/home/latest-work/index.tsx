"use client";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { workData } from "@/data/content";

const LatestWork = () => {
  return (
    <section id="projects">
      <div className="bg-muted">
        <div className="container">
          <div className="py-16 xl:py-32 ">
            <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16">
              <h2>Latest Works</h2>
              <p className="text-xl text-primary">( 04 )</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 xl:gap-y-12">
              {workData.map((value, index) => {
                return (
                  <div
                    key={index}
                    className="group flex flex-col gap-3 xl:gap-5"
                  >
                    <div className="relative">
                      <Image
                        src={value?.image}
                        alt={value?.title}
                        width={570}
                        height={414}
                        className="rounded-lg w-full aspect-[4/3] object-cover"
                      />
                      <Link
                        href={value?.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute top-0 left-0 backdrop-blur-xs bg-primary/15 w-full h-full hidden group-hover:flex rounded-lg"
                      >
                        <span className="flex justify-center items-center p-5 w-full">
                          <svg
                            width="65"
                            height="64"
                            viewBox="0 0 65 64"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              x="0.333374"
                              width="64"
                              height="64"
                              rx="32"
                              fill="#FE4300"
                            />
                            <path
                              d="M25.6667 25.3333H39M39 25.3333V38.6666M39 25.3333L25.6667 38.6666"
                              stroke="#FFFF"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </Link>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={value?.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-primary transition-colors"
                        >
                          <h5 className="lg:text-lg xl:text-xl">{value?.title}</h5>
                        </Link>
                        <Link
                          href={value?.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${value?.title} on GitHub`}
                        >
                          <Image
                            src={"/images/icon/right-arrow-icon.svg"}
                            alt="right-arrow-icon"
                            width={30}
                            height={30}
                          />
                        </Link>
                      </div>
                      <p className="text-sm text-black/80 font-medium">{value?.client}</p>
                      <p className="text-sm leading-relaxed">{value?.description}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {value?.tags.map((tag, tagIdx) => (
                          <Badge
                            key={tagIdx}
                            variant="outline"
                            className="bg-white text-black border-black/15 px-2.5 py-0.5 text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestWork;
