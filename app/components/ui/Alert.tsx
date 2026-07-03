import React from "react";
import { CheckCircle, AlertTriangle, AlertCircle, Info, X } from "lucide-react";

interface AlertProps {
  variant?: "success" | "warning" | "error" | "info";
  title?: string;
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  variant = "info",
  title,
  children,
  onClose,
  className = "",
}) => {
  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-600 flex-shrink-0" />,
  };

  const variants = {
    success: "bg-emerald-50/80 border-emerald-100 text-emerald-800",
    warning: "bg-amber-50/80 border-amber-100 text-amber-800",
    error: "bg-rose-50/80 border-rose-100 text-rose-800",
    info: "bg-blue-50/80 border-blue-100 text-blue-800",
  };

  return (
    <div
      className={`flex gap-3.5 p-4 border rounded-xl smooth-transition ${variants[variant]} ${className}`}
      role="alert"
    >
      <div className="mt-0.5">{icons[variant]}</div>
      <div className="flex-1 text-sm">
        {title && <h5 className="font-bold mb-1 tracking-tight">{title}</h5>}
        <div className="text-xs opacity-90 leading-normal">{children}</div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-black/5 text-current smooth-transition h-fit focus:outline-none focus:ring-1 focus:ring-current/10"
          aria-label="Dismiss alert"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
