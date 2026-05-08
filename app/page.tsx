export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex">

        {/* Sidebar */}
        <aside className="w-64 border-r border-white/10 p-6">
          <h1 className="text-2xl font-semibold tracking-wide">
            OneMind
          </h1>

          <p className="mt-2 text-sm text-white/50">
            Atmosphere Control
          </p>

          <nav className="mt-10 space-y-4 text-sm">
            <div className="text-white">Dashboard</div>
            <div className="text-white/50">Atmospheres</div>
            <div className="text-white/50">Zones</div>
            <div className="text-white/50">Scheduling</div>
            <div className="text-white/50">Analytics</div>
            <div className="text-white/50">Library</div>
            <div className="text-white/50">Settings</div>
          </nav>
        </aside>

        {/* Main Content */}
        <section className="flex-1 p-8">

          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-semibold">
                Hotel Bayerischer Hof
              </h2>

              <p className="mt-2 text-white/50">
                Live Atmosphere Dashboard
              </p>
            </div>

            <div className="rounded-full bg-green-500/20 px-4 py-2 text-sm text-green-400">
              System Active
            </div>
          </div>

          {/* Current Atmosphere */}
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-white/40">
              Current Atmosphere
            </p>

            <h3 className="mt-4 text-5xl font-semibold">
              Luxury Lounge
            </h3>

            <p className="mt-4 max-w-2xl text-white/60">
              Smooth jazz textures, elegant pacing, soft rhythmic motion,
              premium evening hospitality energy.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="rounded-full bg-white px-6 py-3 text-black transition hover:bg-white/80">
                Change Mood
              </button>

              <button className="rounded-full border border-white/20 px-6 py-3 transition hover:bg-white/10">
                View Schedule
              </button>
            </div>
          </div>

          {/* Zones */}
          <div className="mt-10">
            <h4 className="text-xl font-medium">
              Active Zones
            </h4>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">

              {[
                "Lobby",
                "Restaurant",
                "Spa",
              ].map((zone) => (
                <div
                  key={zone}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6"
                >
                  <div className="flex items-center justify-between">
                    <h5 className="text-lg font-medium">
                      {zone}
                    </h5>

                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>

                  <p className="mt-4 text-sm text-white/50">
                    Atmosphere synced and running normally.
                  </p>

                  <div className="mt-6 text-sm text-white/70">
                    Now Playing:
                  </div>

                  <div className="mt-1 text-white">
                    Midnight Terrace
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}