"use client";

import UsersProvider from "@/context/users/UsersProvider";
import UsersList from "./UsersList";
import UsersStats from "./UsersStats";
import UsersSearch from "./UsersSearch";

function UsersListingWrapper() {
  return (
    <UsersProvider>
      <UsersStats />
      <UsersSearch />
      <UsersList />
    </UsersProvider>
  );
}

export default UsersListingWrapper;