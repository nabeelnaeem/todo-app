import { useEffect, useState } from "react";
import TodoHeader from "../assets/components/TodoHeader";
import TodoInput from "../assets/components/TodoInput";
import TodoList from "../assets/components/TodoList";

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
};

const STORAGE_KEY = "todo-app-tasks";

let counter = 0;
function genUniqueId(prefix = "tsk-") {
  return prefix + Date.now().toString(36) + (counter++).toString(36);
}

const InitialTasks: Task[] = [
  { id: genUniqueId(), title: "Buy groceries", completed: false, createdAt: new Date() },
  { id: genUniqueId(), title: "Walk the dog", completed: true, createdAt: new Date() },
  { id: genUniqueId(), title: "Read a book", completed: false, createdAt: new Date() },
];

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (!savedTasks) return InitialTasks;

    try {
      const parsed = JSON.parse(savedTasks) as Array<
        Omit<Task, "createdAt"> & { createdAt: string }
      >;
      
      return parsed.map(task => (
        {...task, createdAt: new Date(task.createdAt)}
      ))
    } catch {
      return InitialTasks;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);
  /**
   * Add Task
   */
  function handleAddTask(taskTitle: string): void {
    const newTask: Task = {
      id: genUniqueId(),
      title: taskTitle,
      completed: false,
      createdAt: new Date(),
    };
    console.log("Adding task:", newTask);
    setTasks((prevTask) => [...prevTask, newTask]);
  }

  /**
   * Delete Task
   */
  function handleTaskDelete(taskId: string): void {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }

  /**
   * Toggle Task Status
   */
  function handleTaskStatus(taskId: string): void {
    const updatedTasksArray = tasks.map((task) => {
      if (task.id === taskId) return { ...task, completed: !task.completed };
      return task;
    });
    setTasks(updatedTasksArray);
  }

  return (
    <>
      <div className="w-full h-24 bg-linear-to-r from-purple-500 to-pink-500 flex items-center justify-center">
        <TodoHeader />
      </div>
      <div className="w-full h-screen bg-gray-100 flex flex-col items-center justify-start gap-3">
        <TodoInput handleTask={handleAddTask} />
        <TodoList
          tasks={tasks}
          handleTaskDelete={handleTaskDelete}
          handleTaskStatus={handleTaskStatus}
        />
      </div>
    </>
  );
}
