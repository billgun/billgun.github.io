// src/components/GameFilters.tsx
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface FilterOption {
  key: string;
  label: string;
}

export default function GameFilters({ filters }: { filters: FilterOption[] }) {
  const [active, setActive] = useState(filters[0]?.key ?? "all");

  const handleChange = (value: string) => {
    setActive(value);
    document.querySelectorAll<HTMLElement>(".game-card").forEach((card) => {
      const status = card.getAttribute("data-status");
      card.classList.toggle("hidden", !(value === "all" || status === value));
    });
  };

  return (
    <Tabs value={active} onValueChange={handleChange} className="mb-7">
      <TabsList className="h-auto flex-wrap gap-2 rounded-none bg-transparent p-0">
        {filters.map((f) => (
          <TabsTrigger
            key={f.key}
            value={f.key}
            className="border-ink text-ink data-active:bg-ink h-auto flex-none rounded-full border-[2px] bg-white px-4 py-2 text-[0.85rem] font-bold shadow-none after:hidden data-active:text-white data-active:shadow-none"
          >
            {f.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
