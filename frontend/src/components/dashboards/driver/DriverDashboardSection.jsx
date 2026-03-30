const fleetTabs = ['Online', 'On Delivery', 'Offline']

const healthStats = [
  { label: 'Fuel Level', value: '88%' },
  { label: 'Tire Pressure', value: 'Optimal' },
]

function DriverDashboardSection({ umbrellaLogo, onBack }) {
  return (
    <section className="mx-auto w-full max-w-7xl overflow-hidden rounded-xl border border-white/10 bg-[#05070d] shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
      <header className="flex items-center justify-between border-b border-white/6 bg-black/35 px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <button type="button" className="text-sm text-white/60">☰</button>
          <img src={umbrellaLogo} alt="Umbrela" className="h-5 w-auto md:h-6" />
        </div>

        <nav className="hidden items-center gap-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45 md:flex">
          <span className="text-[#9db6ff]">Fleet</span>
          <span>Routes</span>
          <span>Shipments</span>
          <span>Analytics</span>
        </nav>

        <div className="flex items-center gap-3 text-xs text-white/55">
          <span>◌</span>
          <span className="rounded bg-white/8 px-1.5 py-0.5 text-[10px]">DRV</span>
          <button
            type="button"
            onClick={onBack}
            className="rounded border border-[#7c9af2]/30 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#a7bbff] hover:bg-[#7c9af2]/12"
          >
            Back
          </button>
        </div>
      </header>

      <div className="space-y-4 px-4 py-5 md:px-6 md:py-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-5xl font-semibold text-white md:text-6xl">Driver Command</h1>
            <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#a5bbff]">● Live GPS Sharing Active</p>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/2 p-1">
            <div className="flex gap-1">
              {fleetTabs.map((tab, index) => (
                <button
                  key={tab}
                  type="button"
                  className={`rounded px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                    index === 0 ? 'bg-[#8ea8ff] text-[#071327]' : 'text-white/60 hover:bg-white/8'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_330px]">
          <article className="rounded-lg border border-white/10 bg-white/2 p-4 md:p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9db6ff]">Incoming Assignment</p>
                <h2 className="mt-1 text-5xl font-semibold text-white/92">Express Logistics #KJ-992</h2>
              </div>
              <span className="rounded bg-[#7c9af2]/26 px-3 py-1 text-sm font-semibold text-[#c0d0ff]">$342.50</span>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">Pickup</p>
                  <p className="mt-1 text-3xl font-medium text-white/90">North Port Terminal A, Sector 4</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">Destination</p>
                  <p className="mt-1 text-3xl font-medium text-white/90">Global Distribution Hub, East Wing</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">Payload Details</p>
                <p className="mt-2 text-xl font-semibold text-white/92">1,240kg • 12 Pallets</p>
                <p className="mt-2 text-sm text-white/55">Estimated transit time: 4h 22m based on current traffic patterns across Zone 7.</p>
              </div>
            </div>

            <div className="mt-5 grid gap-2 sm:grid-cols-[1fr_150px]">
              <button
                type="button"
                className="rounded bg-[#8ea8ff] px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#071327] hover:bg-[#a2b8ff]"
              >
                Accept Shipment
              </button>
              <button type="button" className="rounded border border-white/16 px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white/80 hover:bg-white/6">
                Reject
              </button>
            </div>
          </article>

          <div className="space-y-4">
            <article className="rounded-lg border border-white/10 bg-white/2 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">Daily Earnings</p>
              <div className="mt-2 flex items-end gap-2">
                <p className="text-6xl font-semibold text-white">$1,142</p>
                <p className="pb-2 text-sm font-semibold text-[#9db6ff]">+12%</p>
              </div>
              <div className="mt-4 h-1.5 rounded-full bg-white/8">
                <div className="h-full w-[75%] rounded-full bg-linear-to-r from-[#7c9af2] to-[#afc0ff]" />
              </div>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">75% of daily goal reached</p>
            </article>

            <article className="rounded-lg border border-white/10 bg-white/2 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">Deliveries</p>
              <div className="mt-3 flex items-end gap-2">
                <p className="text-6xl font-semibold text-white">14</p>
                <p className="pb-2 text-base text-white/55">/ 18 today</p>
              </div>
              <div className="mt-4 flex gap-2 text-[10px] font-semibold uppercase tracking-[0.1em]">
                <span className="rounded bg-[#7c9af2]/18 px-2 py-1 text-[#bdd0ff]">4 Express</span>
                <span className="rounded bg-white/10 px-2 py-1 text-white/70">10 Standard</span>
              </div>
            </article>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
          <article className="rounded-lg border border-white/10 bg-white/2 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-4xl font-semibold text-white/92">Vehicle Health</h3>
              <span className="text-white/45">◫</span>
            </div>

            <div className="space-y-4">
              {healthStats.map((stat, index) => (
                <div key={stat.label}>
                  <div className="flex items-center justify-between text-sm text-white/80">
                    <span>{stat.label}</span>
                    <span className="font-semibold text-white">{stat.value}</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/8">
                    <div className={`h-full rounded-full ${index === 0 ? 'w-[88%] bg-[#8ea8ff]' : 'w-full bg-white/35'}`} />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0a1323]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_18%,rgba(95,195,255,0.35),transparent_30%),linear-gradient(165deg,#111827_0%,#0a1527_58%,#09111f_100%)]" />
            <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(141,210,255,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(141,210,255,0.2)_1px,transparent_1px)] [background-size:42px_42px]" />
            <div className="relative flex min-h-[200px] flex-col justify-end p-4 md:min-h-[210px]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">Current Transit</p>
              <p className="mt-1 text-5xl font-semibold text-white">Western Industrial Corridor</p>
              <div className="mt-3 flex justify-end">
                <button type="button" className="rounded bg-black/35 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/85">
                  Expand Map
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default DriverDashboardSection
