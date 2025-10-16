"use client";

import { Todo } from "@/app/types";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import React from "react";

const getTodo = async (todoId: string): Todo => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/${todoId}`);
  return await res.json();
};

const todoOptions = (id: number) =>
  queryOptions<Todo>({
    queryKey: ["todos", id],
    queryFn: () => getTodo(id),
  });

export default function TodoItemPage() {
  const params = useParams<{ todoId: string }>();
  const { isPending, isError, error, data } = useQuery(todoOptions);

  console.log("params", params);

  if (isPending)
    return (
      <div className="size-8 rounded-full border-e-2 border-t-2 animate-spin"></div>
    );
  if (isError)
    return (
      <div className="text-destructive text-sm">
        Oops, sorry. There was an error {error.message}
      </div>
    );

  return data ? (
    <div className="border rounded-lg p-4 grid space-3">
      <div className="font-medium">{data.title}</div>
      <div className="text-sm">{data.body}</div>
      <div className="text-sm">User ID: {data.userId}</div>
      <div className="text-sm">Todo ID: {data.id}</div>
    </div>
  ) : (
    <div className="grid space-y-2 min-w-sm animate-pulse">
      <div className="flex w-full">
        <div className="h-4 rounded-full w-1/4 bg-gray-500"></div>
        <div className="h-4 rounded-full w-3/4 bg-gray-500"></div>
      </div>
      <div className="h-4 rounded-full w-full bg-gray-500"></div>
    </div>
  );
}
