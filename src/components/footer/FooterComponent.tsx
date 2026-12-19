import React from "react";
import FooterQuickLinkButton from "./FooterQuickLinkButton";
import { IoMdMail } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { logAnalyticsEvent } from "@/lib/analytics";

function FooterComponent({
  refs,
}: {
  refs: {
    homeSection: React.RefObject<HTMLDivElement>;
    educationSection: React.RefObject<HTMLDivElement>;
    experienceSection: React.RefObject<HTMLDivElement>;
    skillsSection: React.RefObject<HTMLDivElement>;
    projectSection: React.RefObject<HTMLDivElement>;
  };
}) {
  const scrollToSection = (section: keyof typeof refs) => {
    logAnalyticsEvent("footer_quick_link_click", {
      section: section.replace("Section", ""),
    });
    refs[section]?.current?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="flex flex-col sm:flex-row mb-14 mt-20  mx-24 justify-between  ">
      {/*  */}
      <div className="w-56">
        <p className="text-2xl font-inter-sans">Tarun&apos;s Portfolio</p>
        <p className="text-sm py-6 font-inter-sans">
          Thank you for visiting my personal portfolio website. Connect with me
          over socials.
        </p>
        <p className="text-sm font-inter-sans">
          Keep Rising 🚀. Connect with me over live chat!
        </p>
      </div>
      {/* quick links */}
      {/* Home
Education
Experience
Skills
Projects */}
      <div className="w-56">
        <p className="text-2xl mb-6 font-inter-sans">Quick links</p>
        {/* links */}
        <FooterQuickLinkButton
          text="Home"
          onClick={() => scrollToSection("homeSection")}
        />
        <FooterQuickLinkButton
          text="Education"
          onClick={() => scrollToSection("educationSection")}
        />
        <FooterQuickLinkButton
          text="Experience"
          onClick={() => scrollToSection("experienceSection")}
        />
        <FooterQuickLinkButton
          text="Skills"
          onClick={() => scrollToSection("skillsSection")}
        />
        <FooterQuickLinkButton
          text="Projects"
          onClick={() => scrollToSection("projectSection")}
        />
      </div>
      {/* contact info */}
      <div className="w-64">
        <p className="text-2xl mb-6 font-inter-sans">Contact Info</p>

        <div
          className="flex items-center cursor-pointer"
          onClick={() => {
            logAnalyticsEvent("contact_email_click", { source: "footer" });
            const email = "tarun.rs82004@gmail.com";
            window.location.href = `mailto:${email}`;
          }}
        >
          <IoMdMail className="text-[#ffb703] my-2 rounded-full w-8 h-8 p-[6px] bg-black" />
          <p className="text-sm font-inter-sans pl-1.5 ">
            tarun.rs82004@gmail.com
          </p>
        </div>
        <div className="flex items-center">
          <FaLocationDot className="text-[#ffb703] rounded-full w-8 h-8 p-[7px] bg-black" />
          <p className="text-sm font-inter-sans pl-1.5 ">
            Bengaluru Karnataka India
          </p>
        </div>
      </div>
    </div>
  );
}

export default FooterComponent;
