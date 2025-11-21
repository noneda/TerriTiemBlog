import { useState, useCallback } from "react";

const hookServicios = () => {
  const [service, setService] = useState([
    {
      name: "Charlas y Recorridos Guiados",
      text: "Historia municipal, departamental y nacional con enfoque crítico, narrativo y vivencial. Ideal para instituciones educativas grupos culturales y comunidad general.",
      title: "Exploración Histórica",
    },
    {
      name: "Materiales y Logística",
      text: "Equipos de sonido, decoración temática, material pedagógico y lúdico para enriquecer cualquier actividad cultural.",
      title: "Apoyo para Eventos",
    },
    {
      name: "Actividades y Dinámicas",
      text: "Juegos educativos, actividades recreativas, puestas en escena y dinámicas históricas para todas las edades",
      title: "Experiencias Interactivas",
    },
  ]);

  const [selectService, setSelectService] = useState(null);

  const handleSelectService = useCallback((index) => {
    setSelectService(index);
  }, []);

  return [service, selectService, handleSelectService];
};

const Servicios = () => {
  const [service, selectService, handleSelectService] = hookServicios();

  return (
    <section className="w-full bg-[#0e1a10] text-white py-16 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="h-[380px] md:h-[500px] rounded-xl overflow-hidden shadow-[0_0_20px_10px_rgba(16,30,20,0.45)]">
          <img src="/Img 2.jpg" className="w-full h-full object-cover" />
        </div>

        <div className="space-y-6">
          <h2 className="text-4xl font-semibold text-center md:text-left text-[#d5c28f] font-lime-light">
            NUESTROS SERVICIOS
          </h2>

          {service.map(({ name, text, title }, index) => (
            <div
              key={"service-" + name}
              className={
                index === selectService
                  ? "bg-[#d5c28f]/20 border-l-4 border-[#d5c28f] pl-4 py-3 rounded-md cursor-pointer transition"
                  : "border-l border-[#d5c28f]/40 pl-4 cursor-pointer transition"
              }
              onClick={() => handleSelectService(index)}
            >
              <p className="text-sm text-gray-400">{name}</p>
              <h3 className="text-xl font-semibold font-lime-light">{title}</h3>
              <p className="text-gray-300 text-sm mt-1">{text}</p>
              <button className="mt-2 text-[#d5c28f] text-sm underline">
                Ver más
              </button>
            </div>
          ))}

          <button className="border border-[#d5c28f] text-[#d5c28f] px-6 py-2 rounded-md mt-4 hover:bg-[#d5c28f]/10 transition">
            Solicitar servicio
          </button>
        </div>
      </div>
    </section>
  );
};

export default Servicios;
