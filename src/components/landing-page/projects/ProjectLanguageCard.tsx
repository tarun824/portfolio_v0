import React from "react";
import Image from "next/image";

function ProjectLanguageCard({
  language,
  languageLink,
}: {
  language: string;
  languageLink: string;
}) {
  return (
    <div className="flex items-center w-max rounded-full p-1 pr-2 bg-white">
      {languageLink != "" ? (
        <Image
          src={languageLink}
          alt={`${language} logo`}
          width={30}
          height={30}
          sizes="30px"
          unoptimized={languageLink.endsWith(".svg")}
          className="h-[30px] w-[30px]  rounded-full"
        />
      ) : (
        <div></div>
      )}

      <p className=" text-[15px]  ml-0.5 font-inter-sans font-semibold text-black ">
        {/* Havric AI */}
        {language}
      </p>
    </div>
  );
}

export default ProjectLanguageCard;
