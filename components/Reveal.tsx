"use client";

import { useReveal } from "@/hooks/useReveal";

type Props = {
  as?: "div" | "section" | "header" | "li" | "article";
  className?: string;
  delay?: number;
  children: React.ReactNode;
  id?: string;
};

export default function Reveal({ as: Tag = "div", className, delay = 0, children, id }: Props) {
  const ref = useReveal<HTMLElement>(0.12);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const El = Tag as any;
  return (
    <El
      ref={ref}
      id={id}
      className={className}
      data-reveal
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </El>
  );
}
