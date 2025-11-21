const Footer = () => {
  return (
    <footer className="w-full bg-[#0e1a10] text-white py-10 px-8 border-t border-[#d5c28f]/20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-semibold text-[#d5c28f]">
            Propósito Social
          </h3>
          <p className="text-gray-300 mt-2 leading-relaxed">
            Buscamos que la historia deje de sentirse lejana o aburrida.
            Queremos que las personas la vivan, la cuestionen y la entiendan
            como parte de su presente.
          </p>
        </div>

        {/* Contacto */}
        <div className="flex flex-col md:items-end">
          <h3 className="text-xl font-semibold text-[#d5c28f]">Contacto</h3>
          <p className="text-gray-300 mt-2">
            ¿Deseas solicitar información o agendar un servicio?
          </p>

          <a
            href="mailto:tiempoyterritorio@gmail.com"
            className="mt-3 text-[#d5c28f] underline hover:text-[#f0e3b5] transition"
          >
            tiempoyterritorio@gmail.com
          </a>
        </div>
      </div>

      <div className="mt-10 text-center text-gray-500 text-sm">
        Made by{" "}
        <a href="https://github.com/noneda" className="underline">
          noneda
        </a>
      </div>
    </footer>
  );
};

export default Footer;
