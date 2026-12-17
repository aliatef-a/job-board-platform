import AdminPageHeader from "@/components/common/AdminPageHeader";
import UsersListingWrapper from "@/components/users/UsersListingWrapper";
import { CandidateData } from "@/data/CandidateData";

function UsersPage() {
  return (
    <>
      <AdminPageHeader
        title="USERS"
        subtitle={`${CandidateData.length} ACTIVE USERS`}
        actionButtonLink="/dashboard/users/new"
        actionButtonVariant="accent"
        actionButtonText="+ CREATE USER"
      />
      <UsersListingWrapper />
    </>
  );
}

export default UsersPage;