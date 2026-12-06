"use client";

import JobsProvider from "@/context/jobs/JobsProvider";
import JobCards from "./JobCards";
import FilterSidebar from "./FilterSidebar";
import { PageHeader } from "../common/PageHeader";
import { JobsData } from "@/data";



function JobsListingWrapper() {
  return (
    <JobsProvider>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <PageHeader
          title="ALL POSITIONS"
          subtitle={`${JobsData.length} OPEN ROLES`}
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          <FilterSidebar />
          <JobCards />
        </div>
      </div>
    </JobsProvider>
  );
}

export default JobsListingWrapper;