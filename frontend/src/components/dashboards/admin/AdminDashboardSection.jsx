const statCards = [
  { label: 'Total Companies', value: '124', meta: '+8% YoY' },
  { label: 'Active Drivers', value: '4.2k', meta: '92% Utilization' },
  { label: 'System Users', value: '18.9k', meta: 'Active Now' },
]

const quickActions = [
  { title: 'Manage Companies', detail: 'Configure enterprise accounts and billing.' },
  { title: 'Manage Drivers', detail: 'Verify credentials and fleet assignments.' },
  { title: 'Manage Users', detail: 'Permissions, roles, and security protocols.' },
]

const auditLogs = [
  {
    title: 'Security Protocol Overridden',
    detail: 'System admin alex.ross updated firewall policies for Zone-7 container hub.',
    time: '14:22:01 UTC',
  },
  {
    title: 'New Enterprise Registered',
    detail: 'Velocity Logistics Ltd. has been successfully onboarded to Global Network.',
    time: '12:10:45 UTC',
  },
  {
    title: 'Driver Decertification',
    detail: 'Driver ID #DRV-9921 credentials revoked due to safety non-compliance.',
    time: '09:55:12 UTC',
  },
  {
    title: 'Role Privilege Update',
    detail: 'Group Regional_Managers granted write access to Route Optimization API.',
    time: 'YESTERDAY',
  },
  {
    title: 'Daily State Backup',
    detail: 'Global ledger synchronized and backed up to Cold Storage S3-Main.',
    time: 'YESTERDAY',
  },
]

const infraCards = [
  { label: 'Database', value: '12ms Latency' },
  { label: 'API Gateway', value: '99.98% Up' },
  { label: 'IoT Sync', value: 'Active' },
  { label: 'Network', value: 'Optimized' },
]

function AdminDashboardSection({ umbrellaLogo, onBack }) {
  return (
    <section className="mx-auto w-full max-w-[1400px] rounded-xl border border-[#7c9af2]/20 bg-black/65 shadow-[0_24px_80px_rgba(0,0,0,0.5)] backdrop-blur-[10px]">
      <header className="flex items-center justify-between border-b border-white/10 px-5 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <button type="button" className="text-xl leading-none text-white/65">☰</button>
          <img src={umbrellaLogo} alt="Umbrela" className="h-6 w-auto md:h-7" />
        </div>

        <nav className="hidden items-center gap-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45 md:flex">
          <span className="text-[#7c9af2]">Analytics</span>
          <span>Fleet</span>
          <span>Routes</span>
          <span>Shipments</span>
        </nav>

        <button
          type="button"
          onClick={onBack}
          className="rounded-md border border-[#7c9af2]/35 px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] text-[#a7bbff] hover:bg-[#7c9af2]/10"
        >
          Back
        </button>
      </header>

      <div className="space-y-8 px-5 py-6 md:px-8 md:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold uppercase tracking-tight text-white md:text-5xl">System Overview</h1>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/45">Global Operational Command</p>
          </div>
          <div className="rounded-md border border-[#7c9af2]/25 bg-white/[0.03] px-4 py-3 text-right">
            <p className="text-[9px] uppercase tracking-[0.14em] text-white/45">System Health</p>
            <p className="text-sm font-semibold text-[#9db4ff]">99.9% Nominal</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {statCards.map((card) => (
            <article key={card.label} className="rounded-md border border-white/10 bg-white/[0.02] px-5 py-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/45">{card.label}</p>
              <div className="mt-7 flex items-end gap-3">
                <p className="text-5xl font-semibold leading-none text-white">{card.value}</p>
                <p className="pb-1 text-sm font-semibold text-[#8ea8ff]">{card.meta}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
          <section>
            <h2 className="mb-4 text-2xl font-medium uppercase tracking-tight text-white/85">Quick Actions</h2>
            <div className="space-y-4">
              {quickActions.map((action) => (
                <article key={action.title} className="rounded-md border border-white/10 bg-white/[0.02] p-4">
                  <h3 className="text-2xl font-semibold text-white/90">{action.title}</h3>
                  <p className="mt-2 text-sm text-white/50">{action.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-md border border-white/10 bg-white/[0.01] p-4 md:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-medium uppercase tracking-tight text-white/85">Audit Log Feed</h2>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9bb2ff]">View Detailed History</span>
            </div>
            <div className="space-y-4">
              {auditLogs.map((item) => (
                <article key={`${item.title}-${item.time}`} className="grid grid-cols-[1fr_auto] gap-2 border-b border-white/8 pb-3 last:border-0 last:pb-0">
                  <div>
                    <h3 className="text-xl font-semibold text-white/90">{item.title}</h3>
                    <p className="mt-1 text-sm text-white/55">{item.detail}</p>
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/40">{item.time}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section>
          <h2 className="mb-4 text-2xl font-medium uppercase tracking-tight text-white/85">Global Health Infrastructure</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {infraCards.map((item) => (
              <article key={item.label} className="rounded-md border border-white/10 bg-white/[0.02] px-4 py-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">{item.label}</p>
                <p className="mt-2 text-2xl font-semibold text-white/90">{item.value}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}

export default AdminDashboardSection
