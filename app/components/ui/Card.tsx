import React from "react";

interface CardProps {
  children: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  hoverable?: boolean;
  leftIcon?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  children,
  title,
  subtitle,
  actions,
  footer,
  className = "",
  bodyClassName = "",
  hoverable = false,
  leftIcon,
}) => {
  return (
    <div
      className={`glass-panel rounded-xl shadow-premium smooth-transition
        ${hoverable ? "shadow-premium-hover hover:cursor-pointer" : ""}
        ${className}
      `}
    >
      {(title || subtitle || actions) && (
        <div className="px-6 py-4.5 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {leftIcon && <div className="flex-shrink-0">{leftIcon}</div>}
            <div className="flex flex-col gap-0.5">
              {title && (
                <h3 className="text-sm font-bold text-primary-navy tracking-tight">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-xs text-slate-500">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      
      <div className={`p-6 ${bodyClassName}`}>{children}</div>
      
      {footer && (
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 rounded-b-xl flex items-center justify-between gap-4">
          {footer}
        </div>
      )}
    </div>
  );
};
