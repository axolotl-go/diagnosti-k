import { ChevronRight, Fingerprint, Microscope } from "lucide-react";

const data = [
  {
    icon: <Fingerprint />,
    title: "Para Pacientes",
    description:
      "Consulta tu historial clínico completo, descarga reportes en PDF y utiliza el sistema de validación vía código QR para terceros.",
    portal: "ACCEDER AL PORTAL DE PACIENTE",
  },
  {
    icon: <Microscope />,
    title: "Para Médicos",
    description:
      "Integración vía API para expedientes electrónicos (EMR). Dashboard de seguimiento de referidos y estadísticas epidemiológicas.",
    portal: " PORTAL MÉDICO",
  },
];

const QuickAccess = () => {
  return (
    <section className="bg-surface-container-low py-24 px-8">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-surface-container-lowest p-10 rounded-xl hover:shadow-xl transition-all group border-b-4 border-primary"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="bg-primary/10 p-4 rounded-lg">
                  <span className="material-symbols-outlined text-primary text-3xl">
                    {item.icon}
                  </span>
                </div>
                <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
                  <ChevronRight />
                </span>
              </div>
              <h3 className="font-headline text-2xl font-bold mb-4">
                {item.title}
              </h3>
              <p className="text-on-surface-variant font-body leading-relaxed mb-8">
                {item.description}
              </p>
              <a
                className="inline-flex items-center gap-2 text-primary font-bold text-sm tracking-tight hover:underline"
                href="#"
              >
                {item.portal}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickAccess;
