"use client";

import React from "react";
import SubscriptionForm from "./forms/subscription-form";

const AppHome: React.FC = () => {
  return (
    <>
      <div className="min-h-screen w-full  py-10 flex justify-center items-start">
        <SubscriptionForm />
      </div>
    </>
  );
};

export default AppHome;
