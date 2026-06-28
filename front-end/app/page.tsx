import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-900 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[60%] rounded-full bg-teal-100/40 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-teal-50/60 blur-[80px] pointer-events-none" />

      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full px-6 py-4 backdrop-blur-md border-b border-teal-100/60 bg-white/70">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-teal-600 to-teal-400 flex items-center justify-center font-extrabold text-white text-lg shadow-lg shadow-teal-500/20">
              H
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">
              Habit<span className="text-teal-600">Sync</span>
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-500 font-medium">
            <a href="#features" className="hover:text-teal-600 transition-colors">Features</a>
            <a href="#workflow" className="hover:text-teal-600 transition-colors">How It Works</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-5 py-2 text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-5 py-2.5 text-sm font-semibold rounded-xl glow-button"
            >
              Start Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col">
        <section className="relative pt-20 pb-24 px-6 max-w-7xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-200 bg-teal-50 text-teal-700 text-xs font-semibold mb-8">
            <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
            Introducing HabitSync 2.0
          </div>

          <h1 className="max-w-3xl text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-slate-900">
            Build consistency.<br />
            <span className="text-teal-600">Transform your life.</span>
          </h1>

          <p className="max-w-2xl text-lg text-slate-500 mb-10 font-light leading-relaxed">
            Track, analyze, and optimize your daily habits with a beautiful, easy-to-use dashboard.
            Stay accountable and never break the chain.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16 justify-center">
            <Link
              href="/register"
              className="px-8 py-4 rounded-xl font-semibold glow-button text-center text-base"
            >
              Get Started — It's Free
            </Link>
            <a
              href="#features"
              className="px-8 py-4 rounded-xl font-semibold border border-slate-200 bg-white text-slate-600 hover:text-teal-700 hover:border-teal-200 transition-all text-center text-base"
            >
              Learn More
            </a>
          </div>

          {/* Dashboard Preview */}
          <div className="w-full max-w-5xl rounded-2xl border border-teal-100 bg-white/90 p-5 shadow-xl shadow-teal-500/5 relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <div className="flex items-center gap-1.5 pb-3 border-b border-slate-100">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <span className="text-[10px] text-slate-400 ml-2 font-mono">dashboard.habitsync.app</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 text-left">
              <div className="border border-teal-100 bg-teal-50/40 p-5 rounded-xl">
                <span className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Adherence Rate</span>
                <span className="text-3xl font-extrabold text-slate-800">94.2%</span>
                <div className="w-full bg-teal-100 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div className="bg-gradient-to-r from-teal-500 to-teal-400 h-full rounded-full" style={{width: "94%"}} />
                </div>
              </div>
              <div className="border border-teal-100 bg-teal-50/40 p-5 rounded-xl">
                <span className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Best Streak</span>
                <span className="text-3xl font-extrabold text-slate-800">18 Days</span>
                <div className="flex gap-1.5 mt-3">
                  {[1,2,3,4,5,6,7].map((i) => (
                    <span key={i} className={`flex-1 h-3 rounded-sm ${i < 6 ? 'bg-teal-500' : 'bg-slate-200'}`} />
                  ))}
                </div>
              </div>
              <div className="border border-teal-100 bg-teal-50/40 p-5 rounded-xl">
                <span className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Habits Active</span>
                <span className="text-3xl font-extrabold text-slate-800">8</span>
                <span className="text-xs text-slate-400 block mt-3">🏃 Health · 📚 Learning · 💼 Work</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 px-6 border-t border-teal-50 bg-gradient-to-b from-white to-teal-50/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold mb-4 text-slate-800">Engineered for habit mastery</h2>
              <p className="text-slate-500">Everything you need to stay consistent and build life-changing routines.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="glass-panel p-8 rounded-2xl text-left">
                <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-teal-600 mb-6 text-xl">⚡</div>
                <h3 className="text-xl font-bold mb-3 text-slate-800">Habit Streaks</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Visualize consecutive completions. Build momentum and never break the chain with real-time tracking.
                </p>
              </div>
              <div className="glass-panel p-8 rounded-2xl text-left">
                <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-teal-600 mb-6 text-xl">📊</div>
                <h3 className="text-xl font-bold mb-3 text-slate-800">Analytics Dashboard</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Gain insights with adherence statistics, category breakdowns, and weekly activity charts.
                </p>
              </div>
              <div className="glass-panel p-8 rounded-2xl text-left">
                <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-teal-600 mb-6 text-xl">✅</div>
                <h3 className="text-xl font-bold mb-3 text-slate-800">Quick Check-ins</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Log entries instantly. Just toggle today's checkboxes directly from your dashboard.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-teal-100 text-center text-sm text-slate-400 bg-white">
        <p>&copy; {new Date().getFullYear()} HabitSync. Built for excellence.</p>
      </footer>
    </div>
  );
}
