import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white p-6">
      <h1 className="text-4xl font-bold tracking-tight text-emerald-400">
        Live on the Internet! 🚀
      </h1>
      <p className="mt-4 text-zinc-400">
        My first full-stack app deployed with Next.js and Vercel.
      </p>
    </main>
  );
}
