export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#114C5A,transparent_55%)]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 text-center">
        <span className="mb-6 rounded-full border border-[#FFC801]/30 bg-[#FFC801]/10 px-4 py-2 text-sm text-[#FFC801]">
          Next Generation AI Automation
        </span>

        <h1 className="max-w-5xl font-mono text-5xl font-bold leading-tight md:text-7xl">
          Transform Workflows With Enterprise AI Intelligence
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-slate-300 md:text-xl">
          Deploy autonomous AI agents, automate repetitive operations,
          and accelerate decision making across your organization.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button className="rounded-full bg-[#FFC801] px-8 py-4 font-semibold text-black transition duration-200 hover:scale-105">
            Start Free Trial
          </button>

          <button className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition duration-200 hover:border-white">
            Book Demo
          </button>
        </div>

        {/* Dashboard Mockup */}

        <div className="mt-20 w-full max-w-6xl">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl bg-white/5 p-6">
                <p className="text-sm text-slate-400">
                  Active Agents
                </p>

                <h3 className="mt-3 text-4xl font-bold">
                  128
                </h3>
              </div>

              <div className="rounded-2xl bg-white/5 p-6">
                <p className="text-sm text-slate-400">
                  Tasks Automated
                </p>

                <h3 className="mt-3 text-4xl font-bold">
                  1.2M
                </h3>
              </div>

              <div className="rounded-2xl bg-white/5 p-6">
                <p className="text-sm text-slate-400">
                  Efficiency Gain
                </p>

                <h3 className="mt-3 text-4xl font-bold">
                  +73%
                </h3>
              </div>
            </div>

            <div className="mt-6 h-72 rounded-2xl bg-gradient-to-br from-[#114C5A] to-[#172B36]" />
          </div>
        </div>
      </div>
    </section>
  );
}