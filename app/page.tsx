import Image from "next/image";
import WaitlistForm from "./WaitlistForm";

function getFormspreeAction(): string {
  const raw = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;
  if (!raw?.trim()) return "";
  // Allow either the form ID only (e.g. "xyzabc") or full URL (e.g. "https://formspree.io/f/xyzabc")
  const id = raw.includes("formspree.io") ? raw.replace(/.*\/f\/([^/?#]+).*/, "$1") : raw.trim();
  return `https://formspree.io/f/${id}`;
}

export default function Home() {
  const formAction = getFormspreeAction();

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-10 md:px-10 md:py-14 lg:px-16">
        {/* Hero */}
        <header className="mb-12 flex items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-2 text-sm font-medium tracking-tight text-zinc-200">
            <Image src="/agentplane-logo-cropped.png" alt="AgentPlane" width={24} height={24} />
            <span>AgentPlane</span>
          </div>
          <span className="hidden text-sm text-zinc-400 md:inline">
            Infrastructure for multi-agent AI systems
          </span>
        </header>

        <section className="mb-16 grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center">
          <div className="space-y-6">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
              Control plane for AI agents
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
              Infrastructure for multi-agent AI systems.
            </h1>
            <p className="max-w-xl text-balance text-base leading-relaxed text-zinc-200 sm:text-lg">
              AgentPlane helps teams register, orchestrate, and deploy AI agents across
              frameworks using a shared control plane with built-in observability and
              access control.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#waitlist"
                className="inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-zinc-100 px-6 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
              >
                Join the waitlist
              </a>
              <p className="text-sm text-zinc-400">
                Currently onboarding a small number of teams building multi-agent systems.
              </p>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-zinc-700/80 bg-zinc-900/60 p-5 text-zinc-200">
            <p className="text-sm font-medium uppercase tracking-[0.15em] text-zinc-400">
              For engineering & ML teams
            </p>
            <p className="text-base leading-relaxed">
              Keep orchestration logic out of application code, standardize how agents talk
              to each other, and get production-grade governance from day one.
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex gap-2">
                <span className="mt-[6px] h-[3px] w-[3px] rounded-full bg-zinc-500" />
                <span>Bring your own frameworks and runtimes</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-[6px] h-[3px] w-[3px] rounded-full bg-zinc-500" />
                <span>Standardized A2A interoperability</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-[6px] h-[3px] w-[3px] rounded-full bg-zinc-500" />
                <span>Governed, observable execution graph</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Main content sections */}
        <div className="flex flex-1 flex-col gap-16 pb-16">
          {/* Problem */}
          <section className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="space-y-2">
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
                Multi-agent systems are powerful, but messy to run
              </h2>
              <p className="text-base text-zinc-300">
                Today&apos;s teams stitch together agents, tools, and frameworks with
                ad-hoc glue code that doesn&apos;t scale.
              </p>
            </div>
            <ul className="space-y-2 rounded-xl border border-zinc-700/80 bg-zinc-900/60 p-5 text-base text-zinc-200">
              <li className="flex gap-2">
                <span className="mt-[6px] h-[3px] w-[3px] rounded-full bg-zinc-500" />
                <span>Orchestration logic gets buried in application code</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-[6px] h-[3px] w-[3px] rounded-full bg-zinc-500" />
                <span>Agents built across different frameworks cannot easily interoperate</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-[6px] h-[3px] w-[3px] rounded-full bg-zinc-500" />
                <span>Debugging multi-agent workflows is difficult</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-[6px] h-[3px] w-[3px] rounded-full bg-zinc-500" />
                <span>Security and access control are often an afterthought</span>
              </li>
            </ul>
          </section>

          {/* Solution */}
          <section className="grid gap-6 border-y border-zinc-900 py-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="space-y-2">
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
                AgentPlane is the control plane for AI agents
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-zinc-200">
              AgentPlane provides the infrastructure layer for multi-agent systems.
              Register agents from any framework, orchestrate them through structured
              execution graphs, and manage deployments in a governed environment with
              observability and role-based access control.
            </p>
          </section>

          {/* Key features */}
          <section>
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
                What AgentPlane gives you
              </h2>
              <p className="text-base text-zinc-400">Four primitives, one control plane.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 rounded-xl border border-zinc-700/80 bg-zinc-900/70 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)]">
                <h3 className="text-lg font-medium text-zinc-100">Agent Registry</h3>
                <p className="text-base leading-relaxed text-zinc-200">
                  Bring your own agents. Register agents from different frameworks in one
                  shared directory.
                </p>
              </div>
              <div className="space-y-2 rounded-xl border border-zinc-700/80 bg-zinc-900/70 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)]">
                <h3 className="text-lg font-medium text-zinc-100">Orchestration Engine</h3>
                <p className="text-base leading-relaxed text-zinc-200">
                  Coordinate agents through structured execution graphs that support
                  sequential, parallel, and conditional workflows.
                </p>
              </div>
              <div className="space-y-2 rounded-xl border border-zinc-700/80 bg-zinc-900/70 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)]">
                <h3 className="text-lg font-medium text-zinc-100">A2A Interoperability</h3>
                <p className="text-base leading-relaxed text-zinc-200">
                  Standardize communication between agents across frameworks using the A2A
                  protocol.
                </p>
              </div>
              <div className="space-y-2 rounded-xl border border-zinc-700/80 bg-zinc-900/70 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)]">
                <h3 className="text-lg font-medium text-zinc-100">
                  Governance + Observability
                </h3>
                <p className="text-base leading-relaxed text-zinc-200">
                  Control access with RBAC and monitor agent workflows with built-in
                  logging and tracing.
                </p>
              </div>
            </div>
          </section>

          {/* How it works + Vision, kept compact */}
          <section className="grid gap-10 rounded-xl border border-zinc-700/80 bg-zinc-900/50 p-6 md:grid-cols-2">
            <div className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
                How it fits into your stack
              </h2>
              <ol className="space-y-2 text-base leading-relaxed text-zinc-200">
                <li>1. Register agents in the AgentPlane registry.</li>
                <li>2. Compose workflows that orchestrate agents together.</li>
                <li>3. Deploy orchestrations as production endpoints.</li>
                <li>4. Monitor runs through logs and observability tooling.</li>
              </ol>
            </div>
            <div className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
                The future of enterprise AI is multi-agent
              </h2>
              <p className="text-base leading-relaxed text-zinc-200">
                As organizations build more specialized AI agents, the challenge shifts
                from building individual agents to coordinating many of them together.
                AgentPlane provides the infrastructure layer that makes multi-agent
                systems composable, observable, and production ready.
              </p>
            </div>
          </section>

          {/* Waitlist */}
          <section id="waitlist" className="mt-2 rounded-xl border border-zinc-700/80 bg-zinc-900/60 p-6">
            <div className="mb-4 space-y-2">
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
                Build with AgentPlane
              </h2>
              <p className="text-base text-zinc-200">
                We are currently onboarding early design partners building multi-agent
                systems.
              </p>
            </div>
            <WaitlistForm formAction={formAction} />
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-auto border-t border-zinc-900 pt-6 text-sm text-zinc-400">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium text-zinc-300">AgentPlane</p>
              <p className="text-zinc-400">
                Building infrastructure for multi-agent AI systems.
              </p>
            </div>
            <div className="text-zinc-400">
              <p>
                Email:{" "}
                <a
                  href="mailto:ssrivastava334@gatech.edu"
                  className="underline decoration-zinc-700 underline-offset-2 hover:text-zinc-300"
                >
                  ssrivastava334@gatech.edu
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
