import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "paper" | "ink" | "accent";
  external?: boolean;
  className?: string;
}

const VARIANT: Record<NonNullable<ButtonLinkProps["variant"]>, string> = {
  paper: "bg-paper text-ink",
  ink: "bg-ink text-paper",
  accent: "bg-accent text-accent-ink",
};

export default function ButtonLink({
  href,
  children,
  variant = "paper",
  external = false,
  className = "",
}: ButtonLinkProps) {
  return (
    <motion.a
      href={href}
      whileHover={{ x: -2, y: -2 }}
      whileTap={{ x: 2, y: 2 }}
      transition={{ type: "tween", duration: 0.15 }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center gap-2 border-2 border-ink px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] shadow-brutal-sm transition-shadow duration-200 hover:shadow-brutal ${VARIANT[variant]} ${className}`}
    >
      {children}
    </motion.a>
  );
}