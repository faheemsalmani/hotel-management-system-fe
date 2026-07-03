import React from "react";

export type BadgeVariant = "success" | "warning" | "error" | "info" | "neutral" | "accent";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "neutral",
  className = "",
}) => {
  const baseStyles = "inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full tracking-wide";
  
  const variants = {
    success: "bg-emerald-50 text-emerald-700 border border-emerald-200/50",
    warning: "bg-amber-50 text-amber-700 border border-amber-200/50",
    error: "bg-rose-50 text-rose-700 border border-rose-200/50",
    info: "bg-blue-50 text-blue-700 border border-blue-200/50",
    neutral: "bg-slate-50 text-slate-600 border border-slate-200/50",
    accent: "bg-violet-50 text-violet-700 border border-violet-200/50",
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
