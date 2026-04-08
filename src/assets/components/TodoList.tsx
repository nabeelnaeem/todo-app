import type { Task } from "../../pages/Home";

type TodoListProps = {
  tasks: Task[];
  handleTaskDelete: (taskId: string)=>void;
  handleTaskStatus: (taskId:string)=>void;
};

export default function TodoList(props:TodoListProps) {
  const {tasks, handleTaskDelete, handleTaskStatus} = props;

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;
  
  function handleDelete(taskId: string): void {
    handleTaskDelete(taskId);
  }
  
  function handleStatus(taskId: string): void {
    handleTaskStatus(taskId);
  }

  return (
    <section className="w-full max-w-3xl rounded-2xl bg-white/90 shadow-lg shadow-purple-200/40 px-6 py-6 border border-purple-100">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Your Tasks</h2>
          <p className="text-sm text-gray-500">Organized by status</p>
        </div>
        <div className="flex gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-600">
            Total: {tasks.length}
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-green-600">
            Done: {completedCount}
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
            Pending: {pendingCount}
          </span>
        </div>
      </div>

      <ul className="space-y-3">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between gap-4 rounded-2xl bg-linear-to-r from-purple-50 to-white p-4 shadow-inner"
          >
            <div>
              <p className="text-lg font-medium text-gray-800">{task.title}</p>
              <p className="text-sm text-gray-500">Task ID #{task.id}</p>
            </div>
            <span
              className={`px-3 py-1 text-xs font-semibold rounded-full transition ${
                task.completed ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
              }`}
              onClick={() => handleStatus(task.id)}
            >
              {task.completed ? "Completed" : "Pending"}
            </span>
            <span>
              {task.createdAt.toLocaleDateString()}{" "}
              {task.createdAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </span>
            <span>
              <button className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700 transition hover:bg-red-200"
              onClick={() => handleDelete(task.id)}
              >Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
