export interface DummyTodo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export type DummyTodosResponse = {
  todos: DummyTodo[];
  skip: number;
  limit: number;
  total: number;
};

export const getTodos = async (skip = 0, limit = 3): DummyTodosResponse => {
  const res = await fetch(
    `https://dummyjson.com/todos/?skip=${skip}&limit=${limit}`
  );
  return await res.json();
};

export const addTodo = async (): DummyTodo => {
  const res = await fetch("https://dummyjson.com/todos/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      todo: "Use DummyJSON in the project",
      completed: false,
      userId: 5,
    }),
  });

  return await res.json();
};
