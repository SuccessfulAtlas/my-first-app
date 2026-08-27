"use client";

import { useState } from "react";

export default function Home() {
  // 1. Declare state: [currentValue, updateFunction] = useState(initialValue)
  const [count, setCount] = useState<number>(0);

  // 2. Event handler functions
  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white p-6">
      <div className="flex flex-col items-center gap-6 rounded-2xl bg-zinc-900 border border-zinc-800 p-8 shadow-xl w-full max-w-sm">
        <h1 className="text-xl font-semibold text-zinc-300">Day 2: React State</h1>
        
        {/* Dynamic Display */}
        <div className="text-6xl font-black text-emerald-400 font-mono">
          {count}
        </div>

        {/* Interactive Buttons */}
        <div className="flex items-center gap-3 w-full">
          <button
            onClick={decrement}
            className="flex-1 bg-zinc-800 hover:bg-zinc-700 active:scale-95 text-white font-medium py-2.5 rounded-lg border border-zinc-700 transition"
          >
            -1
          </button>

          <button
            onClick={reset}
            className="bg-zinc-800 hover:bg-zinc-700 active:scale-95 text-zinc-400 hover:text-white px-4 py-2.5 rounded-lg border border-zinc-700 transition"
          >
            Reset
          </button>

          <button
            onClick={increment}
            className="flex-1 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-medium py-2.5 rounded-lg shadow transition"
          >
            +1
          </button>
        </div>
      </div>
    </main>
  );
}