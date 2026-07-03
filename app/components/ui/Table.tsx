import React from "react";

interface TableProps {
  headers: React.ReactNode[];
  children: React.ReactNode;
  className?: string;
  pagination?: React.ReactNode;
}

export const Table: React.FC<TableProps> = ({
  headers,
  children,
  className = "",
  pagination,
}) => {
  return (
    <div className={`w-full flex flex-col ${className}`}>
      <div className="overflow-x-auto -mx-6 sm:mx-0 rounded-xl border border-slate-100 shadow-sm bg-white">
        <div className="inline-block min-w-full align-middle">
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-slate-100 text-left">
              <thead className="bg-slate-50/70">
                <tr>
                  {headers.map((header, idx) => (
                    <th
                      key={idx}
                      scope="col"
                      className="px-6 py-4.5 text-xs font-bold text-slate-500 uppercase tracking-wider select-none"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {children}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {pagination && <div className="mt-4">{pagination}</div>}
    </div>
  );
};
