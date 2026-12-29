import { useState, useEffect, useRef } from 'react'
import { FaBars, FaTimes, FaChevronDown, FaRobot, FaGlobe } from 'react-icons/fa'
import config from '../config.json'
import { openWhatsApp } from '../lib/whatsapp'
import DarmiLogo from './DarmiLogo'

const menuItems = [
  { name: 'IA para empresas', href: '/ia-para-empresas' },
  { name: 'Clientes', href: '#clientes' },
  { name: 'Servicios', href: '#servicios' },
  { name: 'Planes', href: '#planes' },
  { name: 'Stack', href: '#stack' },
  { name: 'Cómo trabajamos', href: '#como' },
  { name: 'Nosotros', href: '#nosotros' },
  { name: 'Contacto', href: '#contacto' },
]

// Accesos a los productos de Darmi
const loginItems = [
  { name: 'DAC', desc: 'DARMI Agent Core: tus agentes de IA', href: 'https://dac.darmi.cl', icon: <FaRobot /> },
  { name: 'Weveria', desc: 'Crea tu sitio web con IA', href: 'https://weveria.com/login', icon: <FaGlobe /> },
]

const Navbar = () => {
  // Sobre el hero oscuro el header es transparente con texto claro; al bajar pasa a blanco.
  const [onHero, setOnHero] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const loginRef = useRef(null)

  // Cierra el menú de ingreso al hacer clic fuera o con Escape
  useEffect(() => {
    if (!loginOpen) return
    const onDown = (e) => { if (loginRef.current && !loginRef.current.contains(e.target)) setLoginOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setLoginOpen(false) }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [loginOpen])

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById('home')
      const limit = hero ? hero.offsetHeight - 72 : 24
      setOnHero(window.scrollY < limit)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const dark = onHero && !mobileMenuOpen
  const linkCls = dark ? 'text-white/75 hover:text-white' : 'text-ink-soft hover:text-ink'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${dark ? 'bg-transparent py-4' : 'glass-nav py-2.5'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#home" aria-label="Darmi, ir al inicio" className="flex items-center gap-2.5">
          <DarmiLogo className={`h-9 w-auto transition-colors ${dark ? 'text-white' : 'text-ink'}`} />
          <span className={`font-display font-extrabold text-[22px] tracking-tight transition-colors ${dark ? 'text-white' : 'text-ink'}`}>Darmi</span>
        </a>

        <div className="hidden lg:flex items-center gap-5 xl:gap-7 ml-auto">
          {menuItems.map((item) => (
            <a key={item.name} href={item.href}
               className={`text-[14.5px] font-medium transition-colors ${linkCls}`}>
              {item.name}
            </a>
          ))}
          <div ref={loginRef} className="relative">
            <button type="button" onClick={() => setLoginOpen(!loginOpen)}
                    aria-haspopup="true" aria-expanded={loginOpen}
                    className={`inline-flex items-center gap-1.5 text-[14.5px] font-semibold transition-colors ${linkCls}`}>
              Ingresar <FaChevronDown className={`text-[10px] transition-transform ${loginOpen ? 'rotate-180' : ''}`} />
            </button>
            {loginOpen && (
              <div className="absolute right-0 top-full mt-3 w-[290px] rounded-[18px] bg-white border border-line shadow-card p-2">
                {loginItems.map((item) => (
                  <a key={item.name} href={item.href} target="_blank" rel="noopener"
                     onClick={() => setLoginOpen(false)}
                     className="flex items-start gap-3 rounded-[12px] px-3 py-2.5 hover:bg-bg-soft transition-colors">
                    <span className="mt-0.5 w-8 h-8 shrink-0 rounded-[10px] bg-[#eef0fd] text-primary text-[14px] flex items-center justify-center">{item.icon}</span>
                    <span>
                      <span className="block text-[14.5px] font-semibold text-ink">{item.name}</span>
                      <span className="block text-[12.5px] text-ink-soft leading-snug">{item.desc}</span>
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
          <a href={config.contact.whatsapp_url} onClick={(e) => openWhatsApp(e, 'navbar')} className="btn-primary !py-2.5 !px-5 text-[14px]">
            Conversemos
          </a>
        </div>

        <div className="lg:hidden flex items-center gap-3 ml-auto">
          <a href={config.contact.whatsapp_url} onClick={(e) => openWhatsApp(e, 'navbar_mobile')} className="btn-primary !py-2 !px-4 !text-[13px]">
            Conversemos
          </a>
          <button className={`text-2xl transition-colors ${dark ? 'text-white' : 'text-ink'}`}
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label="Menú" aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-line px-6 py-4 flex flex-col gap-4 shadow-card">
          {menuItems.map((item) => (
            <a key={item.name} href={item.href} onClick={() => setMobileMenuOpen(false)}
               className="text-[15px] font-medium text-ink-soft">{item.name}</a>
          ))}
          <div className="pt-3 border-t border-line">
            <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-primary mb-2">Ingresar</span>
            <div className="grid grid-cols-2 gap-2">
              {loginItems.map((item) => (
                <a key={item.name} href={item.href} target="_blank" rel="noopener"
                   onClick={() => setMobileMenuOpen(false)}
                   className="flex items-center gap-2 rounded-[12px] border border-line px-3 py-2.5 text-[14.5px] font-semibold text-ink">
                  <span className="text-primary">{item.icon}</span> {item.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
