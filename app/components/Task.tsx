"use client";

import { cn } from "../lib/utils";
import { useTasks } from "../lib/hooks/use-tasks";
import { TaskStatus, type Task } from "../lib/tasks.types";

export function Task({ task: { id, title, status } }: { task: Task }) {
  const { setTaskStatus, deleteTask } = useTasks();

  return (
    <div className="flex items-center gap-4 rounded-md border border-zinc-200 bg-white p-2">
      <input
        type="checkbox"
        id={`task_${id}`}
        onChange={() =>
          setTaskStatus(
            id,
            status === TaskStatus.done ? TaskStatus.todo : TaskStatus.done
          )
        }
        checked={status === TaskStatus.done}
        className="h-4 w-4"
      />
      <div className="text-sm font-medium text-neutral-500">TASK-{id}</div>
      <label
        htmlFor={`task_${id}`}
        className={cn(
          "flex-1 text-sm text-muted-foreground",
          status === TaskStatus.done && "line-through"
        )}
      >
        {title}
      </label>
      <button
        type="button"
        onClick={() => deleteTask(id)}
        className="rounded px-2 py-1 text-xs text-zinc-600 hover:bg-zinc-100"
      >
        <span aria-hidden>Delete</span>
        <span className="sr-only">Delete</span>
      </button>
    </div>
  );
}