"use client";

import React from "react";
import PersonStateDemo from "./person-store-demo";
import Counter from "./counter";
import UserStoreDemo from "./user-store";

const AppHome: React.FC = () => {
  return (
    <>
      <UserStoreDemo />
    </>
  );
};

// const AppHome: React.FC = () => {
//   const queryClient = new QueryClient({
//     defaultOptions: {
//       queries: {
//         retryDelay: (attemptIdx) => Math.min(1000 * 2 ** attemptIdx, 30_000),
//         enabled: false,
//         placeholderData: keepPreviousData,
//       },
//     },
//   });
//   return (
//     <>
//       <QueryClientProvider client={queryClient}>
//         <ReactQueryDevtools initialIsOpen={true} />
//         <Todos />
//       </QueryClientProvider>

//     </>
//   );
// };

export default AppHome;
