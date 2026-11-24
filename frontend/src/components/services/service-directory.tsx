"use client";

import { useMemo, useState } from "react";
import EditServiceButton from "./edit-service-button";
import { Search } from "lucide-react";

type Service = {
  id: number;
  name: string;
  type: "one_on_one" | "group_class" | "assessment";
  duration_minutes: number;
  price: number;
  capacity: number;
  description: string | null;
  is_active: boolean;
};

export default function ServiceDirectory({
  services,
}: {
  services: Service[];
}) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredServices = useMemo(() => {
    const query = search.toLowerCase().trim();

    return services.filter((service) => {
      const matchesSearch =
        !query ||
        service.name.toLowerCase().includes(query) ||
        (service.description ?? "").toLowerCase().includes(query) ||
        String(service.id).includes(query);

      const matchesType = typeFilter === "all" || service.type === typeFilter;

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && service.is_active) ||
        (statusFilter === "inactive" && !service.is_active);

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [services, search, typeFilter, statusFilter]);

  return (
    <div>
      <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-[1fr_190px_160px]">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search services..."
            className="w-full rounded-lg border border-white/10 bg-[#141414] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-white/30"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-lg border border-white/10 bg-[#141414] px-4 py-3 text-sm text-white outline-none focus:border-white/30"
        >
          <option value="all">All Types</option>
          <option value="one_on_one">One-on-One</option>
          <option value="group_class">Group Class</option>
          <option value="assessment">Assessment</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-white/10 bg-[#141414] px-4 py-3 text-sm text-white outline-none focus:border-white/30"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#141414]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-white/[0.02] text-gray-400">
            <tr>
              <th className="px-5 py-4 font-medium">Service</th>
              <th className="px-5 py-4 font-medium">Type</th>
              <th className="px-5 py-4 font-medium">Duration</th>
              <th className="px-5 py-4 font-medium">Price</th>
              <th className="px-5 py-4 font-medium">Capacity</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Service ID</th>
              <th className="px-5 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5">
            {filteredServices.map((service) => (
              <tr key={service.id} className="transition hover:bg-white/[0.02]">
                <td className="px-5 py-4">
                  <p className="font-medium text-gray-200">{service.name}</p>
                  <p className="mt-1 max-w-xs truncate text-xs text-gray-500">
                    {service.description ?? "No description"}
                  </p>
                </td>

                <td className="px-5 py-4 capitalize text-gray-300">
                  {service.type.replaceAll("_", " ")}
                </td>

                <td className="px-5 py-4 text-gray-300">
                  {service.duration_minutes} min
                </td>

                <td className="px-5 py-4 text-gray-300">
                  ${Number(service.price).toFixed(2)}
                </td>

                <td className="px-5 py-4 text-gray-300">{service.capacity}</td>

                <td className="px-5 py-4">
                  <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-gray-300">
                    {service.is_active ? "Active" : "Inactive"}
                  </span>
                </td>

                <td className="px-5 py-4 text-gray-500">#{service.id}</td>

                <td className="px-5 py-4 text-right">
                  <EditServiceButton service={service} />
                </td>
              </tr>
            ))}

            {filteredServices.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  No matching services found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-xs text-gray-500">
        Showing {filteredServices.length} of {services.length} services
      </p>
    </div>
  );
}
