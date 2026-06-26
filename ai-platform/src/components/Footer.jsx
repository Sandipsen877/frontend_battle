export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="font-mono text-xl font-bold text-[#FFC801]">
            AIFlow
          </div>

          <div className="text-sm text-slate-400">
            © 2026 AIFlow. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}