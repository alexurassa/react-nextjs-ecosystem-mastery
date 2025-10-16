"use client";

import React, { useCallback } from "react";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SelectItem } from "@radix-ui/react-select";
import { Button } from "@/components/ui/button";
import {
  ArrowBigLeft,
  ArrowBigLeftDash,
  ArrowBigRight,
  ArrowBigRightDash,
} from "lucide-react";
import {
  Query,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { addTodo, DummyTodo, getTodos } from "./data";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const useTodoMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addTodo,
    onSuccess: (data, variables) => {
      queryClient.setQueryData(["todos"], { id: variables.id }, (oldData) => {
        return { ...oldData, title: "This is the new title" };
      });
    },
  });
};

const Todos: React.FC = () => {
  const [pageSize, setPageSize] = React.useState(3);
  const [pageSkip, setPageSkip] = React.useState(0);

  const {
    isPending,
    isFetching,
    isError,
    data,
    error,
    isPlaceholderData,
    refetch,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: () => getTodos(pageSkip, pageSize),
  });

  React.useEffect(() => {
    // logic for refetching data on each `pageSize` and `pageSkip` change
    refetch();
  }, [pageSkip, pageSize]);

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: addTodo,
    mutationKey: ["todos/add"],
    onSuccess: (data: DummyTodo) => {
      queryClient.invalidateQueries([{ queryKey: ["todos/add"] }]);

      // toast
      toast(`Todo ${data.todo}, added successfully.`);
    },
  });

  const onCreateNewTodo = useCallback(() => {
    mutation.mutate();
  }, []);

  return (
    <div className="min-h-screen">
      <div className="container p-5 mx-auto">
        <div className="flex items-center gap-8 mb-8">
          <Button onClick={onCreateNewTodo}>New Todo</Button>
          <Button onClick={refetch}>Fetch data</Button>

          <Select
            defaultValue={`3`}
            value={pageSize}
            onValueChange={(val) => setPageSize(parseFloat(val))}
          >
            <SelectTrigger className="w-24">
              <SelectValue placeholder="Set page size">{pageSize}</SelectValue>
            </SelectTrigger>

            <SelectContent>
              {[3, 5, 10, 15, 20].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2">
            {/* 1st pg */}
            <Button
              variant="outline"
              size={"icon"}
              aria-label="got to the first page"
              onClick={() => setPageSkip(0)}
              disabled={pageSkip === 0}
            >
              <ArrowBigLeftDash />
            </Button>
            {/* prev page */}
            <Button
              variant="outline"
              aria-label="got to the previous page"
              onClick={() => setPageSkip((prev) => prev - pageSize)}
              disabled={pageSkip === 0}
            >
              <ArrowBigLeft />
              Previous
            </Button>

            {/* next page */}
            <Button
              variant="outline"
              aria-label="got to the next page"
              onClick={() => setPageSkip((prev) => prev + pageSize)}
              disabled={pageSkip >= data?.total - pageSize}
            >
              Next
              <ArrowBigRight />
            </Button>

            {/* last page */}
            <Button
              variant="outline"
              size={"icon"}
              aria-label="got to the last page"
              onClick={() => setPageSkip(data?.total - pageSize)}
              disabled={pageSkip >= data?.total - pageSize}
            >
              <ArrowBigRightDash />
            </Button>
          </div>
        </div>

        {isPending ? (
          <span>Loading...</span>
        ) : isError ? (
          <span>Sorry, there was an error: {error.message}</span>
        ) : data ? (
          <ul>
            {data.todos.map((todoItem) => (
              <li key={todoItem.id} className="flex items-center gap-3">
                <span> {todoItem.id} </span>
                <Badge
                  variant={todoItem.completed ? "secondary" : "destructive"}
                >
                  {todoItem.completed ? "Done" : "Todo"}
                </Badge>
                <span> {todoItem.todo} </span>
              </li>
            ))}
          </ul>
        ) : (
          <span>Sorry, unknown error occured</span>
        )}

        {isFetching ? <span>Fetching...</span> : null}
      </div>
    </div>
  );
};

export default Todos;
