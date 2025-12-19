import { ChevronDown } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80 z-10" />

      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Luxury watch detail"
          className="w-full h-full object-cover animate-slow-zoom"
        />
      </div>

      <div className="relative z-20 h-full flex flex-col items-center justify-center text-white px-6">
        <h1 className="text-[4rem] md:text-[7rem] lg:text-[9rem] font-light tracking-[0.2em] mb-8 opacity-0 animate-fade-in-up">
          GLAMOUR TIME
        </h1>
        <p className="text-lg md:text-xl font-light tracking-[0.3em] opacity-0 animate-fade-in-up-delay mb-16 text-gray-300">
        Le temps, autrement
        </p>
        <button className="opacity-0 animate-fade-in-up-delay-2 group">
          <span className="text-sm tracking-[0.3em] border border-white/30 px-8 py-3 hover:bg-white hover:text-black transition-all duration-500">
          Découvrir
          </span>
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce-slow">
        <ChevronDown className="w-6 h-6 text-white/50" />
      </div>
    </section>
  );
};
