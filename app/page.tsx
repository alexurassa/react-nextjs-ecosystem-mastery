import React from "react";
import UserProfile from "./UserProfile";
import { auth } from "@/auth";

const AppHome: React.FC = async () => {
  const session = await auth();
  if (!session)
    return <div className="text-center text-rose-500">Not Authenticated</div>;

  return (
    <>
      <div className="min-h-screen w-full flex items-center justify-center">
        {session?.user && <UserProfile user={session.user} />}
      </div>
    </>
  );
};

export default AppHome;
