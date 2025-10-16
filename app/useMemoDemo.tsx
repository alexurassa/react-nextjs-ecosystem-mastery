import { dehydrate, QueryClient } from "@tanstack/react-query"

const Loader = () => {
    const queryClient = new QueryClient()

    await queryClient.prefetchQuery()

    return dehydrate(queryClient)
}