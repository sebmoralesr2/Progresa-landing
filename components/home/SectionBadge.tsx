import type { ReactNode } from "react";

type SectionBadgeProps = {
  children: ReactNode;
};

export default function SectionBadge({ children }: SectionBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#FF9500] shadow-sm">
      {children}
    </span>
  );
}
