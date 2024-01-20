// 'use client'
// import { useState, ReactNode } from 'react'
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
// import { Notifications } from "@mantine/notifications";

// export default function Providers({ children }: { children: ReactNode }) {
//   const [queryClient] = useState(
//     () =>
//       new QueryClient({
//         defaultOptions: {
//           queries: {
//             // With SSR, we are set some default staleTime
//             // above 0 to avoid refetching immediately on the client
//             staleTime: 60 * 1000,
//           },
//         },
//       }),
//   )

//   return (
//     <>
//     <Notifications position="top-right" />
//     <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
//     </>
//   )
// }

'use client'
import { useState, ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Notifications } from "@mantine/notifications";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // With SSR, we are set some default staleTime
      // above 0 to avoid refetching immediately on the client
      staleTime: 60 * 1000,
    },
  },
});

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      <Notifications position="top-right" />
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </>
  );
}