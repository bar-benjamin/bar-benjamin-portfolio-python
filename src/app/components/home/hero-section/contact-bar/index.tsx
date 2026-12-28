"use client";
import Image from "next/image";
import Link from "next/link";
import { contactBar as contactBarData } from "@/data/content";

const ContactBar = () => {
  return (
    <section>
      <div className="border-t border-muted">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 md:py-7">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 md:gap-5 lg:gap-11">
              {contactBarData.contactItems.map((value, index) => {
                const isPdf = value?.link.endsWith(".pdf");
                const content = (
                  <>
                    <Image
                      src={value?.icon}
                      alt={value?.type}
                      width={24}
                      height={24}
                      className="min-w-[24px] min-h-[24px]"
                    />

                    <h6 className="text-sm md:text-base xl:text-xl hover:text-primary">
                      {value?.label}
                    </h6>
                  </>
                );

                return isPdf ? (
                  <a
                    key={index}
                    href={value?.link}
                    download
                    className="flex items-center gap-2 lg:gap-4 text-sm md:text-base"
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    key={index}
                    href={value?.link}
                    target={value?.link.startsWith("http") ? "_blank" : undefined}
                    rel={value?.link.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-2 lg:gap-4 text-sm md:text-base"
                  >
                    {content}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center justify-center md:justify-end gap-4 md:gap-2.5">
              {contactBarData.socialItems.map((value, index) => (
                <Link
                  key={index}
                  href={value?.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={value?.icon}
                    alt={value?.platform}
                    width={30}
                    height={30}
                    className="hover:opacity-80"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactBar;
