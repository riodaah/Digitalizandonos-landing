import { FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import config from '../config.json'
import { trackWhatsApp } from '../lib/whatsapp'
import DarmiLogo from './DarmiLogo'

const Footer = () => (
  <footer className="bg-[#0b0f1a] text-slate-300">
    <div className="container mx-auto px-6 py-14">
      <div className="grid md:grid-cols-4 gap-10 mb-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <DarmiLogo className="h-10 w-auto text-white" />
            <span className="font-display font-extrabold text-[22px] text-white">Darmi</span>
          </div>
          <p className="text-slate-400 text-sm max-w-[260px]">
            Agencia de automatización con IA. Automatización de procesos, agentes de IA e implementación de CRM.
          </p>
        </div>

        <div>
          <h4 className="font-display font-bold text-white mb-4">Darmi</h4>
          <div className="space-y-2.5 text-sm">
            <Link to="/ia-para-empresas" className="block text-slate-400 hover:text-white transition-colors">IA para empresas</Link>
            <a href="/#planes" className="block text-slate-400 hover:text-white transition-colors">Planes de agentes IA</a>
            <a href="/#servicios" className="block text-slate-400 hover:text-white transition-colors">Servicios</a>
            <a href="/#stack" className="block text-slate-400 hover:text-white transition-colors">Stack tecnológico</a>
            <a href="/#como" className="block text-slate-400 hover:text-white transition-colors">Cómo trabajamos</a>
            <a href="/#nosotros" className="block text-slate-400 hover:text-white transition-colors">Nosotros</a>
            <Link to="/politicas-de-privacidad" className="block text-slate-400 hover:text-white transition-colors">Política de privacidad</Link>
            <Link to="/terminos-y-condiciones" className="block text-slate-400 hover:text-white transition-colors">Términos y condiciones</Link>
            <Link to="/eliminacion-de-datos" className="block text-slate-400 hover:text-white transition-colors">Eliminación de datos</Link>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-white mb-4">Productos</h4>
          <div className="space-y-2.5 text-sm">
            <a href="https://dac.darmi.cl" target="_blank" rel="noopener" className="block text-slate-400 hover:text-white transition-colors">DAC · DARMI Agent Core</a>
            <a href="https://weveria.com" target="_blank" rel="noopener" className="block text-slate-400 hover:text-white transition-colors">Weveria · sitios web con IA</a>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-white mb-4">Contacto</h4>
          <div className="space-y-3 text-sm">
            <a href={`mailto:${config.contact.email}`} className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors">
              <FaEnvelope className="text-lime" /> {config.contact.email}
            </a>
            <a href={config.contact.whatsapp_url} target="_blank" rel="noopener noreferrer"
               onClick={() => trackWhatsApp('footer')}
               className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors">
              <FaWhatsapp className="text-lime" /> {config.contact.phone}
            </a>
            <p className="text-slate-400">Santiago, Chile</p>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Darmi · darmi.cl</p>
        <p>Hecho en Chile 🇨🇱</p>
      </div>
    </div>
  </footer>
)

export default Footer
