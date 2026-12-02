"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

type ScrollButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  fragment: "1" | "2" | "3";
  target: string;
};

export function ScrollButton({ children, fragment, target, ...props }: ScrollButtonProps) {
  return (
    <button
      {...props}
      onClick={() => {
        window.history.pushState(null, "", `#${fragment}`);
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      {children}
    </button>
  );
}
