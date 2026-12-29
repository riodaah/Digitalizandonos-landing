import { FaArrowRight, FaCheck, FaMicrophone, FaWhatsapp, FaGlobe, FaBolt } from 'react-icons/fa'
import ScrollReveal from './ScrollReveal'

export const WEVERIA_URL = 'https://weveria.com'

const FEATURES = [
  { icon: <FaBolt />, text: 'Tu sitio listo en minutos: la IA arma diseño, textos y fotos' },
  { icon: <FaGlobe />, text: 'Dominio propio con HTTPS, sin pelear con configuraciones' },
  { icon: <FaWhatsapp />, text: 'Botón de WhatsApp para que te escriban directo' },
  { icon: <FaMicrophone />, text: 'Lo cambias cuando quieras, por chat o hablando' },
]

const SectionWeveria = () => (
  <section id="weveria" className="py-24">
    <div className="container mx-auto px-6">
      <ScrollReveal className="max-w-[1080px] mx-auto">
        <article className="relative overflow-hidden rounded-[30px] bg-ink text-white p-8 md:p-12 grid md:grid-cols-[1.15fr_1fr] gap-10 md:gap-12 items-center">
          <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg,#3550e0,#c6f432)' }} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(53,80,224,.35), transparent 65%)' }}
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold tracking-[0.12em] uppercase text-lime">
              Weveria · un producto de Darmi
            </span>
            <h2 className="text-[30px] md:text-[42px] font-extrabold mt-3">
              Crea tu sitio con inteligencia artificial, moderno y al{' '}
              <span className="gradient-text">precio más bajo del mercado</span>
            </h2>
            <p className="text-[17px] text-white/70 mt-4 max-w-[520px]">
              Weveria es nuestra plataforma para que cualquier negocio tenga su sitio web sin
              depender de un diseñador. Cuéntale a la IA qué haces y recibe un sitio profesional,
              listo para publicar.
            </p>

            <ul className="mt-7 space-y-3.5">
              {FEATURES.map((f) => (
                <li key={f.text} className="flex items-start gap-3 text-[15.5px] text-white/90">
                  <span className="mt-0.5 w-7 h-7 shrink-0 rounded-full bg-lime/15 text-lime text-[12px] flex items-center justify-center">
                    {f.icon}
                  </span>
                  {f.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="rounded-[24px] bg-white text-ink p-7 md:p-8 shadow-hero">
              <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-soft">Plan Pro</span>
              <p className="flex items-baseline gap-1.5 mt-2">
                <span className="text-[15px] font-semibold text-ink-soft">desde</span>
                <span className="font-display text-[46px] font-extrabold tracking-tight leading-none">US$3</span>
                <span className="text-[15px] font-semibold text-ink-soft">/ mes</span>
              </p>
              <p className="text-[13.5px] text-ink-soft mt-2">
                Precio de lanzamiento. Crear y probar tu sitio es gratis, sin tarjeta.
              </p>

              <ul className="mt-6 space-y-2.5">
                {['Sitio completo generado con IA', 'Dominio propio y HTTPS', 'Cambios por chat o por voz', 'Cancelas cuando quieras'].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[14.5px]">
                    <span className="w-5 h-5 shrink-0 rounded-full bg-[#eef0fd] text-primary text-[10px] flex items-center justify-center"><FaCheck /></span>
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={WEVERIA_URL}
                target="_blank"
                rel="noopener"
                className="btn-primary w-full mt-7 !text-[16px]"
              >
                Crear mi sitio en Weveria <FaArrowRight className="text-[13px]" />
              </a>
              <p className="text-center text-[12.5px] text-ink-soft mt-3">Te lleva a weveria.com</p>
            </div>
          </div>
        </article>
      </ScrollReveal>
    </div>
  </section>
)

export default SectionWeveria
