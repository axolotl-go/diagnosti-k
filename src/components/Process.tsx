import React from "react";

const data = [
  {
    number: "01",
    title: "Recepción & Toma",
    description:
      " Muestreo bajo protocolos internacionales y digitalización inmediata de la orden médica vía OCR.",
  },
  {
    number: "02",
    title: "Análisis Automatizado",
    description:
      "Tecnología Roche & Siemens de última generación. Minimización del error humano mediante IA.",
  },
  {
    number: "03",
    title: "Entrega Digital",
    description:
      " Validación por especialistas certificados y liberación de resultados vía Cloud en tiempo récord.",
  },
];

const Process = () => {
  return (
    <section className="py-32 px-8 bg-surface-container-high relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="mb-20">
          <h2 className="font-headline text-4xl font-bold tracking-tight mb-4">
            Speed-to-Diagnosis
          </h2>
          <div className="w-24 h-1 bg-primary"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative">
          {data.map((item, index) => (
            <div
              key={index}
              className="p-12 bg-surface-container-lowest border-r border-outline-variant/10 relative group"
            >
              <div className="text-6xl font-black text-surface-container-high mb-8 group-hover:text-primary-fixed transition-colors">
                {item.number}
              </div>
              <h4 className="font-headline text-xl font-bold mb-4">
                {item.title}
              </h4>
              <p className="text-sm text-on-surface-variant font-body leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
