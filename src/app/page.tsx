"use client";

import { useState } from "react";

interface Task {
  id: number;
  text: string;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState<string>("");

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      text: input.trim(),
    };

    // Append new item to array state using the spread operator (...)
    setTasks((prev) => [...prev, newTask]);
    setInput(""); // Clear input box
  };

  const handleDeleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white p-6">
      <div className="w-full max-w-md rounded-2xl bg-zinc-900 border border-zinc-800 p-6 shadow-xl">
        <h1 className="text-xl font-bold text-zinc-100 mb-4">Day 3: Dynamic List</h1>

        {/* Input Form */}
        <form onSubmit={handleAddTask} className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a task and hit Enter..."
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-4 py-2 rounded-lg text-sm transition"
          >
            Add
          </button>
        </form>

        {/* Dynamic Task List */}
        <div className="space-y-2">
          {tasks.length === 0 ? (
            <p className="text-sm text-zinc-500 text-center py-4">No tasks yet. Add one above!</p>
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