import {
  AudioLines,
  Blocks,
  Dna,
  Eye,
  FlaskConical,
  PillBottle,
  Radar,
  SquareActivity,
  TestTubeDiagonal,
} from "lucide-react";
import React from "react";

const info = [
  {
    icon: <FlaskConical />,
    title: "Capacidad Laboratorio",
    description: "12,000+ Parámetros/Día",
  },
  {
    icon: <Eye />,
    title: "Resolución Imagen",
    description: "Sub-milimétrica 4D",
  },
];

const data = [
  {
    title: "Clinical Laboratory",
    sub: [
      {
        title: "Cardiology",
        icon: <SquareActivity />,
      },
      {
        title: "Genetics",
        icon: <Dna />,
      },
      {
        title: "Biochemistry",
        icon: <TestTubeDiagonal />,
      },
    ],
  },
  {
    title: "Imaging Services",
    sub: [
      {
        title: "1.5T MRI",
        icon: <Radar />,
      },
      {
        title: "64-Slice CT",
        icon: <Blocks />,
      },
      {
        title: "4D Ultrasound",
        icon: <AudioLines />,
      },
    ],
  },
];

const Services = () => {
  return (
    <section className="py-32 px-8 bg-surface">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-headline text-4xl font-bold tracking-tight mb-6">
              Service Matrix
            </h2>
            <p className="text-on-surface-variant font-body mb-10 leading-relaxed">
              Infraestructura técnica diseñada para la máxima precisión en
              diagnóstico clínico e imagenología avanzada.
            </p>
            <div className="space-y-4">
              {info.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-surface-container-low rounded-lg"
                >
                  <span className="material-symbols-outlined text-primary">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-outline uppercase tracking-widest">
                      {item.title}
                    </p>
                    <p className="text-sm font-bold">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.map((item, index) => (
              <div key={index} className="space-y-6">
                <h4 className="font-label text-xs font-black tracking-widest text-primary uppercase flex items-center gap-2">
                  <span className="w-8 h-px bg-primary"></span> {item.title}
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  {item.sub.map((subItem, subIndex) => (
                    <div
                      key={subIndex}
                      className="bg-surface-container-lowest p-6 rounded-lg shadow-sm flex items-center gap-6"
                    >
                      <span className="material-symbols-outlined text-primary">
                        {subItem.icon}
                      </span>
                      <span className="font-headline font-bold text-lg">
                        {subItem.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
