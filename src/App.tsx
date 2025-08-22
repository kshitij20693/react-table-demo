import React from "react";
import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "./components/DataTable";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

const mockData: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com1", role: "Admin" },
  { id: 2, name: "Bob", email: "bob@example.com", role: "User" },
  { id: 3, name: "Charlie", email: "charlie@example.com", role: "Manager" },
  { id: 4, name: "David", email: "david@example.com", role: "User" },
  { id: 5, name: "Eve", email: "eve@example.com", role: "Admin" },
];

const columns: ColumnDef<User>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "role", header: "Role" },
];

export default function App() {
  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Reusable Table Example</h1>
      <DataTable columns={columns} data={mockData} />
    </div>
  );
}
