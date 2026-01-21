"use client";

import { useMemo, useState } from "react";

const PLACEHOLDER_CONTENT =
  "Design systems thrive on clarity and repetition. A good post preview should highlight the core idea while staying visually lightweight. Focus on hierarchy: title, subtitle, and a gentle excerpt that shows rhythm and tone. The supporting metadata can live in subtle typography so the reader is pulled toward the headline. Keep the layout comfortable, avoid decorative distractions, and make sure the card remains flexible across device sizes. With a clean baseline, you can swap colors, typography, and spacing without rewriting the structure. This allows teams to experiment quickly and share consistent components across multiple surfaces.";

const buildExcerpt = (text: string, count: number) => {
  const words = text.trim().split(/\s+/).slice(0, count);
  return words.join(" ");
};

export default function PostPreviewPage() {
  const [url, setUrl] = useState("");

  const excerpt = useMemo(
    () => buildExcerpt(PLACEHOLDER_CONTENT, 100),
    [],
  );

  return (
    <div className="min-h-screen bg-app-bg px-6 py-16 text-text-one sm:px-10">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-10">
        <header className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-text-two">
            UI playground
          </p>
          <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Post preview
          </h1>
          <p className="max-w-2xl text-base text-text-two">
            Draft components here before porting them into the main app.
          </p>
        </header>

        <section className="rounded-2xl bg-card-bg p-6 shadow-sm ring-1 ring-black/5">
          <label className="text-sm font-semibold text-text-two" htmlFor="post-url">
            Post URL
          </label>
          <input
            id="post-url"
            className="mt-3 w-full rounded-xl border border-black/10 bg-transparent px-4 py-3 text-sm text-text-one outline-none ring-ui-two focus:ring-2"
            placeholder="https://example.com/post"
            type="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
          />
        </section>

        <section className="rounded-2xl bg-card-bg p-8 shadow-sm ring-1 ring-black/5">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-two">
                Draft preview
              </p>
              <h2 className="text-2xl font-semibold">Designing a calm UI</h2>
              <p className="text-base text-text-two">
                A lightweight layout for previews that stays flexible across
                themes.
              </p>
            </div>
            <div className="text-sm leading-7 text-text-two">
              {excerpt}…
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-text-two">
              <span className="rounded-full bg-ui-two/10 px-3 py-1 text-ui-two">
                {url ? "Custom URL" : "No URL"}
              </span>
              <span>{url || "Add a URL to preview metadata"}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
