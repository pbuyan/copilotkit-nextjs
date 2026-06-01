"use client";

import { AddTodo } from "./AddTodo";
import { Task } from "./Task";
import { useTasks } from "../lib/hooks/use-tasks";
import { TaskStatus } from "../lib/tasks.types";

export function TasksList() {
  const { tasks } = useTasks();
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-8 md:p-24">
      <div className="flex flex-col gap-4 min-w-full md:min-w-[500px]">
        <h1 className="text-2xl font-bold">✍️ My Todos</h1>
        <AddTodo />

        {tasks
          .sort((a, b) => {
            if (a.status === b.status) {
              return a.id - b.id;
            }
            return a.status === TaskStatus.todo ? -1 : 1;
          })
          .map((task) => (
            <Task key={task.id} task={task} />
          ))}
      </div>
    </main>
  );
}