import { useState } from "react";

const Button = (props) => {
  const {
    children = "Placeholder",
    classname = "bg-[#0297C7]",
    size = "text-lg",
    textColor = "text-white",
  } = props;
  return (
    <div>
      <button
        className={`flex flex-row rounded-full ${classname} ${size} px-4 py-2 ${textColor} justify-center items-center cursor-pointer`}
      >
        {children}
      </button>
    </div>
  );
};

export default Button;
