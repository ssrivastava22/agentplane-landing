"use client";

import { useState } from "react";

type Props = { formAction: string };

export default function WaitlistForm({ formAction }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formAction) return;
    const form = e.currentTarget;
    const body = new FormData(form);
    setStatus("loading");
    try {
      const res = await fetch(formAction, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok || data.ok === true) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-zinc-700/80 bg-zinc-900/60 p-6 text-center">
        <p className="text-base font-medium text-zinc-200">You’re on the list.</p>
        <p className="mt-1 text-base text-zinc-300">We’ll be in touch soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 md:flex-row md:items-end">
        <div className="flex-1 space-y-1.5">
          <label htmlFor="email" className="block text-xs font-medium text-zinc-400">
            Work email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            disabled={status === "loading"}
            placeholder="you@company.com"
            className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-50 outline-none ring-0 placeholder:text-zinc-600 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 disabled:opacity-60"
          />
        </div>
        <div className="flex-1 space-y-1.5">
          <label htmlFor="company" className="block text-xs font-medium text-zinc-400">
            Company (optional)
          </label>
          <input
            id="company"
            name="company"
            type="text"
            disabled={status === "loading"}
            placeholder="Company name"
            className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-50 outline-none ring-0 placeholder:text-zinc-600 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 disabled:opacity-60"
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="mt-1 inline-flex items-center justify-center rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 disabled:opacity-60 md:mt-0"
        >
          {status === "loading" ? "Submitting…" : "Join the waitlist"}
        </button>
      </div>
      {status === "error" && (
        <p className="text-sm text-red-400">Something went wrong. Please try again.</p>
      )}
    </form>
  );
}
