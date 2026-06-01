export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center gap-8 text-center">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="inline-block h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.2)]"
          />
          <span className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Beacon
          </span>
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
          Uptime monitoring & status pages,
          <br className="hidden sm:block" /> without the busywork.
        </h1>

        <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Beacon watches your URLs, alerts you the moment something breaks, and
          gives every project a clean public status page. Built for indie
          hackers and small teams.
        </p>

        <p className="text-sm text-zinc-400 dark:text-zinc-500">
          Coming soon. We&apos;re building in the open.
        </p>
      </main>
    </div>
  );
}
