"use client";

import { useId, useState, type FormEvent, type KeyboardEvent } from "react";

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

function createTodo(text: string): Todo {
  return {
    id: crypto.randomUUID(),
    text: text.trim(),
    completed: false,
  };
}

export function TodoApp() {
  const listId = useId();
  const inputId = useId();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [draft, setDraft] = useState("");

  const remaining = todos.filter((t) => !t.completed).length;
  const completed = todos.length - remaining;

  function handleAdd() {
    const text = draft.trim();
    if (!text) return;
    setTodos((prev) => [createTodo(text), ...prev]);
    setDraft("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    handleAdd();
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }

  function handleInputKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      <header className="mb-8 text-center">
        <p className="mb-2 text-sm font-medium tracking-widest text-violet-500 uppercase">
          Stay organized
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Todos
        </h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Add tasks, check them off, and clear what&apos;s done.
        </p>
      </header>

      <div className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-xl shadow-zinc-200/50 ring-1 ring-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none dark:ring-white/10">
        <form
          onSubmit={handleSubmit}
          className="flex gap-2 border-b border-zinc-100 p-4 dark:border-zinc-800"
        >
          <label htmlFor={inputId} className="sr-only">
            New todo
          </label>
          <input
            id={inputId}
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="What needs to be done?"
            autoComplete="off"
            className="min-w-0 flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-400/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-violet-500 dark:focus:bg-zinc-950 dark:focus:ring-violet-500/20"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            className="shrink-0 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Add
          </button>
        </form>

        <ul
          id={listId}
          role="list"
          aria-label="Todo list"
          className="max-h-[min(24rem,50vh)] divide-y divide-zinc-100 overflow-y-auto dark:divide-zinc-800"
        >
          {todos.length === 0 ? (
            <li className="px-6 py-14 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-violet-50 text-violet-500 dark:bg-violet-950/50 dark:text-violet-400">
                <ChecklistIcon className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                No todos yet
              </p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">
                Add your first task above to get started.
              </p>
            </li>
          ) : (
            todos.map((todo) => (
              <li
                key={todo.id}
                className="group flex items-center gap-3 px-4 py-3 transition hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={todo.completed}
                  aria-label={
                    todo.completed
                      ? `Mark "${todo.text}" as incomplete`
                      : `Mark "${todo.text}" as complete`
                  }
                  onClick={() => toggleTodo(todo.id)}
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 ${
                    todo.completed
                      ? "border-violet-600 bg-violet-600 text-white"
                      : "border-zinc-300 bg-white hover:border-violet-400 dark:border-zinc-600 dark:bg-zinc-950 dark:hover:border-violet-500"
                  }`}
                >
                  {todo.completed && <CheckIcon className="h-3 w-3" />}
                </button>
                <span
                  className={`min-w-0 flex-1 text-sm leading-snug transition ${
                    todo.completed
                      ? "text-zinc-400 line-through dark:text-zinc-600"
                      : "text-zinc-800 dark:text-zinc-200"
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  type="button"
                  onClick={() => deleteTodo(todo.id)}
                  aria-label={`Delete "${todo.text}"`}
                  className="shrink-0 rounded-lg p-1.5 text-zinc-400 opacity-0 transition group-hover:opacity-100 hover:bg-red-50 hover:text-red-600 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </li>
            ))
          )}
        </ul>

        {todos.length > 0 && (
          <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 bg-zinc-50/80 px-4 py-3 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400">
            <span>
              {remaining === 0
                ? "All done!"
                : `${remaining} item${remaining === 1 ? "" : "s"} left`}
              {completed > 0 && (
                <span className="text-zinc-400 dark:text-zinc-600">
                  {" "}
                  · {completed} completed
                </span>
              )}
            </span>
            {completed > 0 && (
              <button
                type="button"
                onClick={clearCompleted}
                className="rounded-lg px-2 py-1 font-medium text-violet-600 transition hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:text-violet-400 dark:hover:bg-violet-950/40 dark:hover:text-violet-300"
              >
                Clear completed
              </button>
            )}
          </footer>
        )}
      </div>
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 6l3 3 5-5" />
    </svg>
  );
}

function TrashIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 4h12M5.5 4V3a1 1 0 011-1h3a1 1 0 011 1v1M6 7v4M10 7v4M3.5 4l.5 9a1 1 0 001 1h6a1 1 0 001-1l.5-9" />
    </svg>
  );
}

function ChecklistIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M9 6h12M9 12h12M9 18h12M3 6h.01M3 12h.01M3 18h.01" />
      <circle cx="3" cy="6" r="1" fill="currentColor" stroke="none" />
      <circle cx="3" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="3" cy="18" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
