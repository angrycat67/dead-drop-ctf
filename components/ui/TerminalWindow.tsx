import { ReactNode } from "react";

interface TerminalWindowProps {
  title: string;
  children: ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "full";
  minHeight?: "none" | "sm" | "md" | "lg" | "xl";
  className?: string;
  contentClassName?: string;
}

const maxWidthClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  full: "max-w-full",
};

const minHeightClasses = {
  none: "",
  sm: "min-h-[360px]",
  md: "min-h-[460px]",
  lg: "min-h-[560px]",
  xl: "min-h-[660px]",
};

export function TerminalWindow({
  title,
  children,
  maxWidth = "4xl",
  minHeight = "none",
  className = "",
  contentClassName = "",
}: TerminalWindowProps) {
  return (
    <div className={`mx-auto w-full ${maxWidthClasses[maxWidth]} ${className}`}>
      <div className={`flex flex-col border border-static-grey/30 bg-[#0a0a0a] ${minHeightClasses[minHeight]}`}>
        {/* Window title bar */}
        <div className="flex shrink-0 items-center justify-between border-b border-static-grey/30 bg-[#1a1a1a] px-4 py-2">
          <span className="font-[var(--font-data)] text-xs text-static-grey">
            {title}
          </span>
        </div>

        {/* Content */}
        <div className={`flex grow flex-col p-6 font-[var(--font-data)] text-sm ${contentClassName}`}>
          {children}
        </div>
      </div>
    </div>
  );
}
