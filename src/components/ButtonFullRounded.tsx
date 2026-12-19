"use client";
import React from "react";

function ButtonFullRounded({
  text,
  onClick,
  variant = "outline",
}: {
  text: string;
  onClick: () => void;
  variant?: "outline" | "primary";
}) {
  const variantClasses =
    variant === "primary"
      ? "bg-[#4FC3F7] text-black border-[#4FC3F7] hover:opacity-90"
      : "border-[#4FC3F7] text-white hover:bg-[#4FC3F7] hover:text-black";
  return (
    <button
      className={`border-[1.5px] rounded-3xl px-5 py-2 font-medium cursor-pointer transition-colors ${variantClasses}`}
      onClick={() => {
        onClick();
      }}
    >
      {text}
    </button>
  );
}

export default ButtonFullRounded;
