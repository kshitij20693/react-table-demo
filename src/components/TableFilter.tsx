import React from "react";

type TableFilterProps = {
  globalFilter: string;
  setGlobalFilter: (value: string) => void;
};

export function TableFilter({ globalFilter, setGlobalFilter }: TableFilterProps) {
  return (
    <div className="mb-3">
      <input
        type="text"
        placeholder="Search..."
        value={globalFilter ?? ""}
        onChange={(e) => setGlobalFilter(e.target.value)}
        className="p-2 border rounded w-full"
      />
    </div>
  );
}
