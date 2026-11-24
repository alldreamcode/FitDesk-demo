"use client";

import { useState } from "react";
import ClientSearch from "./clients-search";
import EditClientButton from "./edit-client-button";
import DeleteClientButton from "./delete-client-button";
type Client = {
  id: number;
  full_name: string;
  email: string;
  join_date: string;
};

export default function ClientDirectory({ clients }: { clients: Client[] }) {
  const [search, setSearch] = useState("");

  const filteredClients = clients.filter((client) => {
    const query = search.toLowerCase();

    return (
      client.full_name.toLowerCase().includes(query) ||
      client.email.toLowerCase().includes(query)
    );
  });

  return (
    <div>
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-medium">All Clients</h2>
          <p className="mt-1 text-sm text-gray-500">
            Showing {filteredClients.length} of {clients.length} clients
          </p>
        </div>

        <ClientSearch value={search} onChange={setSearch} />
      </div>

      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141414]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-white/[0.02] text-gray-400">
              <tr>
                <th className="px-6 py-4 text-right font-medium">Actions</th>
                <th className="px-6 py-4 font-medium">Client</th>
                <th className="px-6 py-4 font-medium">Email</th>
                <th className="px-6 py-4 font-medium">Join Date</th>
                <th className="px-6 py-4 font-medium">Client ID</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {filteredClients.map((client) => (
                <tr
                  key={client.id}
                  className="transition hover:bg-white/[0.02]"
                >
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <EditClientButton client={client} />
                      <DeleteClientButton
                        clientId={client.id}
                        clientName={client.full_name}
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-white">
                    {client.full_name}
                  </td>
                  <td className="px-6 py-4 text-gray-400">{client.email}</td>
                  <td className="px-6 py-4 text-gray-400">
                    {new Date(
                      `${client.join_date}T00:00:00`,
                    ).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-gray-500">#{client.id}</td>
                </tr>
              ))}

              {filteredClients.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    No matching clients found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
