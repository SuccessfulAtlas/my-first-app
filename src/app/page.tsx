"use client";

import { useState, useEffect } from "react";

interface Task {
  id: number;
  text: string;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState<string>("");
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // 1. Read from localStorage once when component first mounts in the browser
  useEffect(() => {
    const saved = localStorage.getItem("saved_tasks");
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse tasks from storage", err);
      }
    }
    setIsLoaded(true);
  }, []);

  // 2. Write to localStorage whenever `tasks` changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("saved_tasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      text: input.trim(),
    };

    setTasks((prev) => [...prev, newTask]);
    setInput("");
  };

  const handleDeleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white p-6">
      <div className="w-full max-w-md rounded-2xl bg-zinc-900 border border-zinc-800 p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-zinc-100">Day 4: Persistent Tasks</h1>
          <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono">
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
          </span>
        </div>

        {/* Input Form */}
        <form onSubmit={handleAddTask} className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a task and press Enter..."
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-medium px-4 py-2 rounded-lg text-sm transition"
          >
            Add
          </button>
        </form>

        {/* Task List */}
        <div className="space-y-2">
          {!isLoaded ? (
            <p className="text-sm text-zinc-500 text-center py-4">Loading saved tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="text-sm text-zinc-500 text-center py-4">No tasks found. Add your first one!</p>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between bg-zinc-800/50 border border-zinc-700/50 rounded-lg px-3 py-2 text-sm"
              >
                <span className="text-zinc-200">{task.text}</span>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="text-zinc-500 hover:text-red-400 text-xs px-2 py-1 rounded transition"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}