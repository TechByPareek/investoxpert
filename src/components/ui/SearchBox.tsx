"use client";

import { useState } from "react";

const tabs = ["Buy", "Rent", "AI ✨"];

export default function SearchBox() {
  const [active, setActive] = useState(tabs[0]);

  return (
    <div className="mt-12 w-full max-w-[1120px]">
      <div className="flex">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={active === tab}
            onClick={() => setActive(tab)}
            className={`w-28 py-3 text-sm font-medium first:rounded-tl-lg last:rounded-tr-lg md:w-40 ${
              active === tab ? "bg-white/50" : "bg-black/50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4 rounded-b-lg rounded-tr-lg bg-white p-5 text-black md:flex-row md:items-end md:p-8">
        <label className="text-sm text-gray-500">
          Type
          <select className="mt-1 block w-full font-medium text-black md:w-48">
            <option>Residential</option>
            <option>Commercial</option>
          </select>
        </label>
        <label className="flex-1 text-sm text-gray-500">
          Where
          <input
            type="search"
            placeholder="Search by location, project, builder or PIN code"
            className="mt-1 block w-full border-b border-gray-200 py-1 text-black outline-none focus:border-brand"
          />
        </label>
        <button type="button" className="rounded-lg bg-brand px-8 py-4 text-sm font-medium text-white">
          Browse Properties
        </button>
      </div>
    </div>
  );
}