import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full text-center space-y-8">
        <h1 className="text-3xl sm:text-5xl font-bold">Welcome to Cosmic Event Tracker</h1>
        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300">
          Track Near-Earth Objects and cosmic events with real-time data.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center rounded-md bg-blue-600 text-white px-6 py-3 font-medium hover:bg-blue-700 transition-colors"
          >
            Sign up
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-md border border-neutral-300 dark:border-neutral-700 px-6 py-3 font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            Sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
