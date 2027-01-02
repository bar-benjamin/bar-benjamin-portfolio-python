"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { useState } from "react";
import type { ChangeEvent } from "react";
import { contactLinks as contactData } from "@/data/content";
import { buildContactEmail } from "@/lib/contact-email";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    email: "",
    message: "",
  });
  const email = buildContactEmail(formData);

  // The site has no mail server: the visitor sends the message from their own
  // email app. The fields stay filled in, since we can't tell if the app opened.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setCopyState("idle");
    window.location.assign(email.mailtoUrl);
  };
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email.body);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setCopyState("idle");
  };

  return (
    <section id="contact" className="no-print">
      <div className="container">
        <div className="pt-16 md:pt-32 pb-20">
          <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16">
            <h2>Contact Me</h2>
            <p className="text-xl text-primary">( 05 )</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-7 sm:gap-12">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <Label htmlFor="name" className="label">
                      Name *
                    </Label>
                    <Input
                      required
                      className="w-full border-0 border-b border-border rounded-none focus-visible:ring-0 focus-visible:border-primary! focus-visible:outline-none py-2!"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="number" className="label">
                      Phone *
                    </Label>
                    <Input
                      required
                      className="w-full border-0 border-b border-border rounded-none focus-visible:ring-0 focus-visible:border-primary! focus-visible:outline-none py-2!"
                      id="number"
                      type="tel"
                      name="number"
                      value={formData.number}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email" className="label">
                    Email *
                  </Label>
                  <Input
                    required
                    className="w-full border-0 border-b border-border rounded-none focus-visible:ring-0 focus-visible:border-primary! focus-visible:outline-none py-2!"
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <Label htmlFor="message" className="label">
                    Message *
                  </Label>
                  <Textarea
                    required
                    className="w-full border-0 border-b border-border rounded-none focus-visible:ring-0 focus-visible:border-primary! focus-visible:outline-none py-2!"
                    name="message"
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={2}
                  />
                </div>
                {submitted ? (
                  <div role="status" className="flex flex-col gap-3 text-muted-foreground">
                    <p>
                      Your email app should open with this message ready. It reaches me once you press Send there.
                    </p>
                    <p>
                      Nothing opened?{" "}
                      <a
                        href={email.gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary underline underline-offset-4"
                      >
                        Open it in Gmail
                      </a>
                      , or{" "}
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="text-primary underline underline-offset-4 cursor-pointer"
                      >
                        copy the message
                      </button>{" "}
                      and send it to <span className="text-black inline-block max-w-full">{email.to}</span>.
                    </p>
                    {copyState === "copied" && <p>Message copied.</p>}
                    {copyState === "failed" && (
                      <p>Copying didn&apos;t work in this browser. Your text is still in the form above.</p>
                    )}
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    This opens your email app with the message filled in, ready for you to send.
                  </p>
                )}
                <Button
                  variant="outline"
                  type="submit"
                  className="relative overflow-hidden cursor-pointer w-fit h-full py-2 sm:py-3 md:py-5 px-4 sm:px-5 md:px-7 border border-primary rounded-full group"
                >
                  <span className="relative z-10 text-xl font-medium text-primary group-hover:text-white transition-colors duration-300">
                    Continue in Email
                  </span>
                </Button>
              </div>
            </form>
            <div className="flex flex-col sm:flex-row md:flex-col justify-between gap-5 md:gap-20 items-center md:items-end">
              <div className="flex flex-wrap flex-row md:flex-col items-start md:items-end gap-4 md:gap-6">
                {contactData.socialLinks.map((value, index) => {
                  const isPdf = value?.href.endsWith(".pdf");
                  return (
                    <div key={index}>
                      {isPdf ? (
                        <a
                          href={value?.href}
                          download
                          className="text-base sm:text-lg font-normal text-muted-foreground hover:text-primary"
                        >
                          {value?.title}
                        </a>
                      ) : (
                        <Link
                          href={value?.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base sm:text-lg font-normal text-muted-foreground hover:text-primary"
                        >
                          {value?.title}
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-wrap justify-center gap-5 lg:gap-11 items-end">
                {contactData.contactInfo.map((value, index) => {
                  return (
                    <div key={index}>
                      <Link
                        href={value?.link}
                        className="text-base lg:text-lg text-black font-normal border-b border-black pb-3 hover:text-primary hover:border-primary"
                      >
                        {value?.label}
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
