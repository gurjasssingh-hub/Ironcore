import React from "react";

const Button = ({
  children,
  text = "Get Started",
  className = "",
  onClick,
  type = "button",
}) => {
  return (
  <button
  type={type}
  onClick={onClick}
  className={`group relative overflow-hidden
    inline-flex items-center justify-center
    rounded-md
    px-6 py-3
    min-w-[140px]
    text-sm font-semibold
    text-white
    bg-zinc-900
    border border-zinc-700
    ${className}
  `}
>
  <span className="relative z-10 flex items-center gap-2">
    {children || text}
    <span>→</span>
  </span>
</button>
  );
};
  

export default Button;