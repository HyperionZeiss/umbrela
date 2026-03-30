import umbrellaLogo from './assets/umbrela.svg'
import accountIcon from './assets/account.svg'
import heroIllustration from './assets/hero.svg'
import anywhereIcon from './assets/anywhere.svg'
import quicklyIcon from './assets/quickly.svg'
import safetyIcon from './assets/safety.svg'
import inHandIcon from './assets/inhand.svg'
import serviceIllustration from './assets/service.svg'
import weAreIllustration from './assets/weare.svg'
import networkIllustration from './assets/network.svg'
import { BackgroundBeams } from './components/ui/background-beams'
import { motion } from 'motion/react'
import { useState } from 'react'
import Header from './components/pages/Header'
import HeroSection from './components/pages/HeroSection'
import ServiceSection from './components/pages/ServiceSection'
import AboutSection from './components/pages/AboutSection'
import FooterSection from './components/pages/FooterSection'
import AdminDashboardSection from './components/dashboards/admin/AdminDashboardSection'
import CompanyDashboardSection from './components/dashboards/company/CompanyDashboardSection'
import UserDashboardSection from './components/dashboards/user/UserDashboardSection'
import DriverDashboardSection from './components/dashboards/driver/DriverDashboardSection'
import SignupSection from './components/auth/SignupSection'
import LoginSection from './components/auth/LoginSection'
import { sectionReveal, staggerChildren, fadeUpItem } from './components/pages/animations'

function App() {
  const [activeView, setActiveView] = useState('landing')
  const [authMode, setAuthMode] = useState('login')
  const [dashboardMode, setDashboardMode] = useState('admin')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative min-h-screen w-full overflow-hidden px-6 pb-10 pt-6 text-left font-['Poppins','Segoe_UI',Tahoma,Geneva,Verdana,sans-serif] text-[#ffffff] md:px-10 md:pb-12 md:pt-8 lg:px-16"
    >
      <BackgroundBeams className="pointer-events-none fixed inset-0 z-0" />

      <div className="relative z-10">
        {activeView === 'landing' ? (
          <>
            <Header
              umbrellaLogo={umbrellaLogo}
              accountIcon={accountIcon}
              onAccountClick={() => {
                setAuthMode('login')
                setActiveView('auth')
              }}
            />

            <HeroSection
              heroIllustration={heroIllustration}
              sectionReveal={sectionReveal}
              staggerChildren={staggerChildren}
              fadeUpItem={fadeUpItem}
            />

            <ServiceSection
              anywhereIcon={anywhereIcon}
              quicklyIcon={quicklyIcon}
              safetyIcon={safetyIcon}
              inHandIcon={inHandIcon}
              serviceIllustration={serviceIllustration}
              sectionReveal={sectionReveal}
              staggerChildren={staggerChildren}
              fadeUpItem={fadeUpItem}
            />

            <AboutSection
              networkIllustration={networkIllustration}
              weAreIllustration={weAreIllustration}
              sectionReveal={sectionReveal}
            />

            <FooterSection umbrellaLogo={umbrellaLogo} sectionReveal={sectionReveal} />
          </>
        ) : activeView === 'auth' ? (
          <section className="mx-auto w-full max-w-5xl pt-4">
            <button
              type="button"
              onClick={() => setActiveView('landing')}
              className="text-xs uppercase tracking-[0.12em] text-[#8aa7ff] hover:text-[#a8bcff]"
            >
              ← Back to home
            </button>

            {authMode === 'login' ? (
              <LoginSection
                sectionReveal={sectionReveal}
                onSignUpClick={() => setAuthMode('signup')}
                onLoginSuccess={() => {
                  setDashboardMode('admin')
                  setActiveView('dashboard')
                }}
              />
            ) : (
              <SignupSection sectionReveal={sectionReveal} onLoginClick={() => setAuthMode('login')} />
            )}
          </section>
        ) : (
          <section className="space-y-4">
            <div className="mx-auto flex w-full max-w-7xl items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDashboardMode('admin')}
                className={`rounded-md border px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  dashboardMode === 'admin'
                    ? 'border-[#7c9af2]/45 bg-[#7c9af2]/18 text-[#c5d3ff]'
                    : 'border-white/20 text-white/55 hover:border-white/35 hover:text-white/80'
                }`}
              >
                Admin Dashboard
              </button>
              <button
                type="button"
                onClick={() => setDashboardMode('company')}
                className={`rounded-md border px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  dashboardMode === 'company'
                    ? 'border-[#7c9af2]/45 bg-[#7c9af2]/18 text-[#c5d3ff]'
                    : 'border-white/20 text-white/55 hover:border-white/35 hover:text-white/80'
                }`}
              >
                Company Dashboard
              </button>
              <button
                type="button"
                onClick={() => setDashboardMode('user')}
                className={`rounded-md border px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  dashboardMode === 'user'
                    ? 'border-[#7c9af2]/45 bg-[#7c9af2]/18 text-[#c5d3ff]'
                    : 'border-white/20 text-white/55 hover:border-white/35 hover:text-white/80'
                }`}
              >
                User Dashboard
              </button>
              <button
                type="button"
                onClick={() => setDashboardMode('driver')}
                className={`rounded-md border px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  dashboardMode === 'driver'
                    ? 'border-[#7c9af2]/45 bg-[#7c9af2]/18 text-[#c5d3ff]'
                    : 'border-white/20 text-white/55 hover:border-white/35 hover:text-white/80'
                }`}
              >
                Driver Dashboard
              </button>
            </div>

            {dashboardMode === 'admin' ? (
              <AdminDashboardSection umbrellaLogo={umbrellaLogo} onBack={() => setActiveView('landing')} />
            ) : dashboardMode === 'company' ? (
              <CompanyDashboardSection umbrellaLogo={umbrellaLogo} onBack={() => setActiveView('landing')} />
            ) : dashboardMode === 'user' ? (
              <UserDashboardSection umbrellaLogo={umbrellaLogo} onBack={() => setActiveView('landing')} />
            ) : (
              <DriverDashboardSection umbrellaLogo={umbrellaLogo} onBack={() => setActiveView('landing')} />
            )}
          </section>
        )}
      </div>
    </motion.div>
  )
}

export default App
