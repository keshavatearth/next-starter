import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-app-bg px-6 py-16 text-text-one sm:px-10">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-10">
        <header className="flex flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-text-two">
            Create starter
          </p>
          <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Build your next starter faster
          </h1>
          <p className="max-w-2xl text-base text-text-two">
            Define your starter flows and set your design tokens in one place.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-card-bg p-6 shadow-sm ring-1 ring-black/5">
            <h2 className="text-lg font-semibold">Create starter</h2>
            <p className="mt-2 text-sm text-text-two">
              Scaffold a new starter project. This will be wired later.
            </p>
            <button
              className="mt-6 rounded-full bg-ui-one px-5 py-2 text-sm font-semibold text-app-bg"
              type="button"
            >
              Create starter
            </button>
          </div>
          <div className="rounded-2xl bg-card-bg p-6 shadow-sm ring-1 ring-black/5">
            <h2 className="text-lg font-semibold">Define colors</h2>
            <p className="mt-2 text-sm text-text-two">
              Pick light and dark palettes for your starter.
            </p>
            <Link
              className="mt-6 inline-flex rounded-full bg-ui-two px-5 py-2 text-sm font-semibold text-app-bg"
              href="/design/colors"
            >
              Define colors
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
