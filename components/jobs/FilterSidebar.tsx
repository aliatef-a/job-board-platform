"use client";

import { useJobs } from "@/context/jobs/JobsContext";
import { Input } from "../ui/input";
import { BrutalSelect } from "../ui/BrutalUI";
import { Button } from "../ui/button";
import { SlidersHorizontal } from "lucide-react";


function FilterSidebar() {
  const {
    search,
    setSearch,
    typeFilter,
    setTypeFilter,
    locationFilter,
    setLocationFilter,
  } = useJobs();

  return (
    <div className="brutal-border space-y-6 bg-card p-6 lg:sticky lg:top-24 lg:col-span-1 lg:self-start">
      <header className="flex items-center justify-between gap-4 border-b-[3px] border-border pb-4">
        <div>
          <p className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            FIND THE RIGHT ROLE
          </p>
          <h3 className="mt-1 font-heading text-lg font-bold">FILTERS</h3>
        </div>
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center border-[3px] border-border bg-accent text-accent-foreground"
        >
          <SlidersHorizontal size={20} strokeWidth={2.5} />
        </span>
      </header>
      <Input
        label="SEARCH"
        placeholder="ROLE, COMPANY, SKILL..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <BrutalSelect
        label="JOB TYPE"
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        options={[
          { value: "ALL", label: "ALL TYPES" },
          { value: "FULL-TIME", label: "FULL-TIME" },
          { value: "CONTRACT", label: "CONTRACT" },
          { value: "PART-TIME", label: "PART-TIME" },
        ]}
      />
      <BrutalSelect
        label="LOCATION"
        value={locationFilter}
        onChange={(e) => setLocationFilter(e.target.value)}
        options={[
          { value: "ALL", label: "ALL LOCATIONS" },
          { value: "REMOTE", label: "REMOTE" },
          { value: "NEW YORK", label: "NEW YORK" },
          { value: "SAN FRANCISCO", label: "SAN FRANCISCO" },
          { value: "LONDON", label: "LONDON" },
          { value: "BERLIN", label: "BERLIN" },
        ]}
      />
      <Button variant="accent" className="w-full">
        APPLY FILTERS
      </Button>
    </div>
  );
}

export default FilterSidebar;