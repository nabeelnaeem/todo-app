import { useState, type ChangeEvent } from "react";

export default function TodoInput({ handleTask }: { handleTask: (taskTitle: string) => void }) {
  const [task, setTask] = useState<string>("");

  function handleChange(e: ChangeEvent<HTMLInputElement, HTMLInputElement>): void {
    setTask(e.target.value);
  }

  function handleClick(): void {
    handleTask(task);
    setTask("");
  }

  return (
    <div className="w-full max-w-xl px-4 pt-8">
      <div className="rounded-2xl border border-white/70 bg-white p-6 shadow-xl shadow-slate-200/70">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-500">
            Quick Add
          </p>
          <h2 className="mt-1 text-lg font-semibold text-slate-900">Create a new task</h2>
          <p className="mt-1 text-sm text-slate-500">Capture it now and keep your list moving.</p>
        </div>

        <form className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="text"
            placeholder="Add a new task..."
            aria-label="New task"
            className="w-full flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 shadow-inner transition focus:border-fuchsia-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-fuchsia-100"
            value={task}
            onChange={handleChange}
          ></input>
          <button
            type="button"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-linear-to-r from-fuchsia-500 to-rose-500 px-5 py-3 font-medium text-white shadow-lg shadow-fuchsia-200 transition hover:from-fuchsia-600 hover:to-rose-600 focus:outline-none focus:ring-4 focus:ring-fuchsia-200 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:from-gray-300 disabled:to-gray-300 disabled:text-gray-500 disabled:shadow-none"
            onClick={handleClick}
            disabled={!task.trim()}
          >
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}
