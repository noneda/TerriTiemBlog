import Servicios from "@/app/assets/Servicios";

const App = () => {
  return (
    <main className="max-w-6xl flex flex-col gap-3 mt-5">
      <section className="relative bg-[#122418] shadow-[0_0_20px_10px_rgba(18,35,24,0.4)]/30 rounded-md py-20 px-6">
        <div className=" mx-auto">
          <h2 className="text-[#C9A24B] font-lime-light font-semibold tracking-wider uppercase text-center text-4xl mb-6">
            Quiénes Somos
          </h2>
          <p className="text-white text-lg leading-relaxed text-center">
            Territorio y Tiempo es un proyecto que busca conectar a las
            comunidades con su historia a través de experiencias recreativas,
            educativas y culturales. Creemos que conocer el pasado fortalece la
            identidad, impulsa la reflexión y une a las personas con su
            territorio.
          </p>
        </div>
      </section>

      <section className="relative bg-[#0E1A10] py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          <div className="p-8">
            <h3 className="text-[#C9A24B] font-lime-light font-semibold tracking-wider uppercase text-center text-4xl mb-6">
              Misión
            </h3>
            <p className="text-white text-lg leading-relaxed text-center">
              Promover el conocimiento histórico mediante actividades lúdicas,
              teatrales y pedagógicas que permitan a las comunidades vivir,
              comprender y valorar los hechos que han marcado su territorio.
            </p>
          </div>

          <div className="p-8">
            <h3 className="text-[#C9A24B] font-lime-light font-semibold tracking-wider uppercase text-center text-4xl mb-6">
              Visión
            </h3>
            <p className="text-white text-lg leading-relaxed text-center">
              Para el año 2032, ser un referente en los municipios y pueblos
              aledaños como una iniciativa que fomenta la identidad cultural y
              ofrece espacios donde cada comunidad pueda reconocer y compartir
              su historia, incluso cuando esta no esté llena de recuerdos
              agradables.
            </p>
          </div>
        </div>
      </section>

      <section className="relative  py-20 px-6">
        <div className="mx-auto">
          <h3 className="text-[#C9A24B] font-lime-light font-semibold tracking-wider uppercase text-center text-4xl mb-6">
            Objetivos
          </h3>
          <section className="w-full bg-[#0e1a10] text-white py-16 px-8">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="hidden md:flex justify-center relative">
                <div className="w-0.5 bg-green-900 h-full"></div>

                <div className="absolute top-0 w-4 h-4 rounded-full bg-[#bfa65c]"></div>
                <div className="absolute top-1/3 w-4 h-4 rounded-full bg-[#bfa65c]"></div>
                <div className="absolute top-2/3 w-4 h-4 rounded-full bg-[#bfa65c]"></div>
                <div className="absolute bottom-0 w-4 h-4 rounded-full bg-[#bfa65c]"></div>
              </div>

              <div className="space-y-14 md:col-span-2">
                <div>
                  <h3 className="text-xl font-semibold font-lime-light text-[#bfa65c]">
                    Difusión Histórica
                  </h3>
                  <p className="text-gray-300">
                    Difundir hechos históricos mediante experiencias
                    recreativas, culturales y educativas que conecten a las
                    comunidades con su pasado.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold font-lime-light text-[#bfa65c]">
                    Diseño de Experiencias
                  </h3>
                  <p className="text-gray-300">
                    Crear actividades lúdicas, teatrales y gamificadas que
                    faciliten la comprensión y apropiación del patrimonio
                    cultural.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold font-lime-light text-[#bfa65c]">
                    Participación Comunitaria
                  </h3>
                  <p className="text-gray-300">
                    Incentivar la participación de la comunidad para fortalecer
                    la identidad cultural y el sentido de pertenencia
                    territorial.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold font-lime-light text-[#bfa65c]">
                    Sostenibilidad del Proyecto
                  </h3>
                  <p className="text-gray-300">
                    Establecer alianzas con instituciones educativas, empresas y
                    entidades culturales para asegurar la continuidad del
                    proyecto.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold font-lime-light text-[#bfa65c]">
                    Espacios de Reflexión
                  </h3>
                  <p className="text-gray-300">
                    Crear espacios donde las personas puedan reflexionar sobre
                    su origen, entender su historia y fortalecer su identidad.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
      <Servicios />
    </main>
  );
};

export default App;
