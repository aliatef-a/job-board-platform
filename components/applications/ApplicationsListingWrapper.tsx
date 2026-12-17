"use client";
import ApplicationsFilter from "./ApplicationsFilter";
import ApplicationsStatusSummary from "./ApplicationsStatusSummary";
import ApplicationsTable from "./ApplicationsTable";
import ApplicationsProvider from "@/context/applications/ApplicationsProvider";


function ApplicationsListingWrapper() {
  return (
    <ApplicationsProvider>
      <ApplicationsFilter />
      <ApplicationsStatusSummary />
      <ApplicationsTable />
    </ApplicationsProvider>
  );
}

export default ApplicationsListingWrapper;