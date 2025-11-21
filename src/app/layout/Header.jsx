const Header = () => {
  return (
    <header className="relative h-[600px] w-full max-w-8xl">
      <img
        src="/Img 1.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      <div className="absolute inset-0 bg-black/40"></div>

      <h1
        className="font-lime-light text-white text-5xl lg:text-7xl
             absolute bottom-0 left-1/2 -translate-x-1/2
             bg-black/10 px-10 py-6 backdrop-blur-sm
             w-full text-center
             "
      >
        Territorio y Tiempo
      </h1>
    </header>
  );
};

export default Header;
