import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { logAnalyticsEvent } from "@/lib/analytics";

function SocialMediaLinks() {
  return (
    <div className="flex items-center cursor-pointer mt-3">
      <FaLinkedin
        onClick={() => {
          logAnalyticsEvent("social_link_click", {
            platform: "linkedin",
            source: "hero",
          });
          window.open("https://www.linkedin.com/in/tarun-rs/");
        }}
        className="text-[#4FC3F7]  rounded-full w-10 h-10 p-[10px] bg-black"
      />
      <FaGithub
        onClick={() => {
          logAnalyticsEvent("social_link_click", {
            platform: "github",
            source: "hero",
          });
          window.open("https://github.com/tarun824");
        }}
        className="text-[#4FC3F7]  rounded-full mx-2 w-10 h-10 p-[10px] bg-black"
      />
      <IoMdMail
        onClick={() => {
          logAnalyticsEvent("contact_email_click", { source: "hero" });
          const email = "tarun.rs82004@gmail.com";
          window.location.href = `mailto:${email}`;
        }}
        className="text-[#4FC3F7]  rounded-full  w-10 h-10 p-[10px] bg-black"
      />
    </div>
  );
}

export default SocialMediaLinks;
