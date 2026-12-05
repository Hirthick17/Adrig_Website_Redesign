import Image from "next/image";

/* Client and partner logos, as published on adrig.co.in. */
const CLIENTS: { file: string; name: string }[] = [
  { file: "southern-railways", name: "Southern Railways" },
  { file: "miporis", name: "Miporis" },
  { file: "vit", name: "Vellore Institute of Technology" },
  { file: "sist", name: "Sathyabama Institute of Science and Technology" },
  { file: "sri-sairam", name: "Sri Sai Ram Engineering College" },
  { file: "st-josephs", name: "St. Joseph's College of Engineering" },
  { file: "lifco", name: "LIFCO Books" },
  { file: "chargcom", name: "Chargcom" },
  { file: "datadrone", name: "DataDrone" },
  { file: "elan", name: "Elan Enterprises" },
  { file: "vedic", name: "Vedic Essentials" },
  { file: "vminds", name: "Vminds Technologies" },
  { file: "bts", name: "BTS" },
  { file: "fai", name: "FAI" },
  { file: "dmi", name: "DMI" },
  { file: "doomein", name: "Doomein" },
  { file: "ss-pack-care", name: "SS Pack Care" },
  { file: "temple-and-towns", name: "Temple and Towns" },
];

export function ClientLogos() {
  return (
    <section id="clients" className="ds-section">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-[7vw]">
          <div>
            <p className="ds-eyebrow">Clients</p>
            <h2 className="ds-h2 mt-5">Trusted by teams across India.</h2>
          </div>
          <p className="ds-lead">
            From Southern Railways to growing businesses and leading institutions, these are organisations ADRIG has built for.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CLIENTS.map((c) => (
            <li
              key={c.file}
              className="ds-card flex h-[112px] items-center justify-center px-5 py-4 transition-shadow duration-200 hover:shadow-[var(--ds-shadow-hover)]"
            >
              <Image
                src={`/images/clients/strip/${c.file}.webp`}
                alt={c.name}
                width={180}
                height={64}
                className="h-auto max-h-[60px] w-auto max-w-full object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ClientLogos;
