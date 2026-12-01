import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import DarmiLogo from '../components/DarmiLogo'

// Página pública que Meta exige como "URL de instrucciones para la eliminación de datos"
// de la App DARMI Agent Core (Configuración de la app → Básica).
const LAST_UPDATED = '1 de diciembre de 2026'

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
    <div className="space-y-3 text-slate-300 leading-relaxed text-[15px]">{children}</div>
  </div>
)

const EliminacionDatos = () => {
  useEffect(() => {
    document.title = 'Eliminación de datos — Darmi'
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white">
      <nav className="sticky top-0 z-50 bg-[#0b0f1a]/90 backdrop-blur border-b border-white/10 px-6 py-4">
        <div className="container mx-auto flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
            <FaArrowLeft /> Volver al inicio
          </Link>
          <span className="text-white/20">|</span>
          <Link to="/" className="flex items-center gap-2">
            <DarmiLogo className="h-8 w-auto text-white" />
            <span className="font-display font-extrabold text-[20px] text-white">Darmi</span>
          </Link>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-16 max-w-3xl">
        <div className="mb-12">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Legal</p>
          <h1 className="text-4xl font-bold mb-4">Instrucciones para la eliminación de datos</h1>
          <p className="text-slate-400 text-sm">Última actualización: {LAST_UPDATED}</p>
        </div>

        <Section title="1. A quién aplica">
          <p>
            Esta página explica cómo eliminar los datos que <strong className="text-white">DARMI Agent Core</strong> (DAC), la plataforma de agentes de IA de Darmi, obtiene a través de Instagram, Facebook o WhatsApp. Aplica a:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-white">Empresas</strong> que conectaron su cuenta profesional de Instagram, su página de Facebook o su número de WhatsApp a un agente de DAC.</li>
            <li><strong className="text-white">Personas</strong> que enviaron mensajes a una empresa que usa DAC para responder.</li>
          </ul>
        </Section>

        <Section title="2. Quitar el acceso de DAC a tu cuenta">
          <p>Puedes desconectar DAC en cualquier momento. Desde ese momento DAC deja de recibir datos de tu cuenta:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-white">Desde Instagram:</strong> Configuración y actividad → Apps y sitios web → selecciona "DARMI Agent Core" → Eliminar.</li>
            <li><strong className="text-white">Desde Facebook:</strong> Configuración y privacidad → Configuración → Integraciones comerciales → selecciona "DARMI Agent Core" → Eliminar.</li>
            <li><strong className="text-white">Desde el panel de DAC</strong> (administradores de la empresa): Administración → Agentes → Canales → Instagram → Desconectar.</li>
          </ul>
          <p>Quitar el acceso no borra por sí solo los datos ya guardados. Para eso, sigue el paso 3.</p>
        </Section>

        <Section title="3. Solicitar la eliminación de tus datos">
          <p>
            Escríbenos a{' '}
            <a href="mailto:contacto@darmi.cl?subject=Eliminaci%C3%B3n%20de%20datos" className="text-primary hover:underline">contacto@darmi.cl</a>{' '}
            con el asunto <strong className="text-white">"Eliminación de datos"</strong> e indica:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Tu nombre.</li>
            <li>Tu nombre de usuario de Instagram, el nombre de tu página de Facebook o tu número de WhatsApp.</li>
            <li>Si eres una persona que escribió a una empresa, el nombre de esa empresa o su cuenta de Instagram.</li>
          </ul>
          <p>
            Verificaremos la solicitud y eliminaremos tus datos en un plazo máximo de <strong className="text-white">30 días</strong>. Te confirmaremos por correo cuando esté hecho, con un código de confirmación.
          </p>
        </Section>

        <Section title="4. Qué datos se eliminan">
          <ul className="list-disc pl-6 space-y-2">
            <li>Las conversaciones y mensajes asociados a tu cuenta o a tu identificador.</li>
            <li>Los datos de perfil obtenidos de Meta (nombre, nombre de usuario, foto).</li>
            <li>En el caso de empresas, también los tokens de acceso y la configuración de la conexión.</li>
          </ul>
          <p>
            Solo conservaremos lo que la ley nos obligue a mantener (por ejemplo, registros contables), y nunca datos obtenidos de Meta más allá de lo necesario.
          </p>
        </Section>

        <Section title="5. Más información">
          <p>
            Consulta nuestra{' '}
            <Link to="/politicas-de-privacidad" className="text-primary hover:underline">Política de Privacidad</Link>{' '}
            para conocer cómo tratamos tus datos y tus derechos según la Ley N° 21.719.
          </p>
        </Section>
      </main>

      <footer className="border-t border-white/10 py-8 px-6 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Darmi · <a href="https://www.darmi.cl" className="hover:text-slate-300 transition-colors">darmi.cl</a></p>
        <div className="flex justify-center gap-4 mt-2">
          <Link to="/politicas-de-privacidad" className="hover:text-slate-300 transition-colors">Política de Privacidad</Link>
          <span>·</span>
          <Link to="/terminos-y-condiciones" className="hover:text-slate-300 transition-colors">Términos y Condiciones</Link>
          <span>·</span>
          <Link to="/eliminacion-de-datos" className="hover:text-slate-300 transition-colors">Eliminación de datos</Link>
        </div>
      </footer>
    </div>
  )
}

export default EliminacionDatos
