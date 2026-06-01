"use client";

import { useState } from "react";
import { useTasks } from "../lib/hooks/use-tasks";

export function AddTodo() {
  const [title, setTitle] = useState("");
  const { addTask } = useTasks();

  const handleAddTask = () => {
    addTask(title);
    setTitle("");
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div className="flex items-center mb-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="Add a new todo..."
          className="flex-1 mr-2 rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900"
        />
        <button
          type="submit"
          disabled={!title}
          onClick={handleAddTask}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Add
        </button>
      </div>
    </form>
  );
}