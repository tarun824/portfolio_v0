import React from "react";
import Image from "next/image";

function SkillSingleSkillBox({
  programmingLanguage,
  linkForLanguageLogo,
}: {
  programmingLanguage: string;
  linkForLanguageLogo: string;
}) {
  return (
    <div
      // onClick={() => {
      //   let data = {
      //     languageName: programmingLanguage,
      //     link: linkForLanguageLogo,
      //   };
      //   navigator.clipboard.writeText(JSON.stringify(data));
      // }}
      className="flex flex-col h-28 w-28 justify-center items-center bg-[rgba(0,0,22,0.9)] rounded-xl "
    >
      <Image
        src={linkForLanguageLogo}
        alt={`${programmingLanguage} logo`}
        width={56}
        height={56}
        sizes="56px"
        unoptimized={linkForLanguageLogo.endsWith(".svg")}
        className=" w-14 h-14 "
      />{" "}
      <p className="font-semibold font-inter-sans mt-2">
        {programmingLanguage}
      </p>
    </div>
  );
}

export default SkillSingleSkillBox;
