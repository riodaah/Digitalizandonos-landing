import ScrollReveal from './ScrollReveal'

// Logos en public/Images/clientes. `dark` = el logo viene sobre fondo oscuro;
// `square` = logo casi cuadrado, se muestra más alto para que se lea igual que los anchos.
const CLIENTS = [
  { name: 'Buses Hualpén', logo: '/Images/clientes/hualpen.webp' },
  { name: 'CFS · Exportación de fruta', logo: '/Images/clientes/cfs.webp', square: true },
  { name: 'Farpal Ltda. · Servicios generales', logo: '/Images/clientes/farpal.webp' },
  { name: 'SFB', logo: '/Images/clientes/sfb.webp', square: true },
  { name: 'Grupo Casas', logo: '/Images/clientes/grupo-casas.webp', dark: '#0b1a33' },
  { name: 'A&M Remodelaciones', logo: '/Images/clientes/am-remodelaciones.webp' },
]

// Se repite la lista para que la cinta cubra pantallas anchas y el bucle no tenga saltos.
const REPEAT = 2

const LogoTile = ({ client }) => (
  <div
    className="logo-tile shrink-0 mx-3 w-[220px] md:w-[250px] h-[104px] md:h-[116px] rounded-[20px] border border-line shadow-soft flex items-center justify-center px-7"
    style={{ background: client.dark || '#ffffff' }}
  >
    <img src={client.logo} alt={client.name} loading="lazy" draggable="false"
         className={`${client.square ? 'max-h-[78px] md:max-h-[86px]' : 'max-h-[56px] md:max-h-[62px]'} max-w-full w-auto object-contain select-none`} />
  </div>
)

const SectionClients = () => {
  const half = Array.from({ length: REPEAT }, () => CLIENTS).flat()
  return (
    <section id="clientes" className="py-20 bg-bg-soft border-b border-line overflow-hidden">
      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center max-w-[640px] mx-auto">
          <span className="eyebrow">Clientes</span>
          <h2 className="text-[30px] md:text-[40px] font-bold">Empresas que ya trabajan con Darmi</h2>
        </ScrollReveal>
      </div>

      <ScrollReveal className="mt-12">
        <div className="marquee py-3" role="region" aria-label="Logos de clientes de Darmi">
          <div className="marquee-track">
            <div className="flex">
              {CLIENTS.map((c) => <LogoTile key={c.name} client={c} />)}
              {half.slice(CLIENTS.length).map((c, i) => (
                <div key={`a${i}`} aria-hidden="true" className="flex"><LogoTile client={c} /></div>
              ))}
            </div>
            <div className="flex" aria-hidden="true">
              {half.map((c, i) => <LogoTile key={`b${i}`} client={c} />)}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
export default SectionClients
