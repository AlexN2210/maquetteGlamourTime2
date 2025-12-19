import { useEffect, useRef, useState } from 'react';

const watches = [
  {
    id: 1,
    name: 'MICHAEL KORS',
    tagline: 'The essence of precision',
    image: 'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=1920',
    details: 'Automatic movement • 42mm • Sapphire crystal',
  },
  {
    id: 2,
    name: 'BURBERRY',
    tagline: 'Where art meets engineering',
    image: 'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=1920',
    details: 'Swiss movement • 40mm • Titanium case',
  },
  {
    id: 3,
    name: 'APEX',
    tagline: 'Timeless innovation',
    image: 'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=1920',
    details: 'Chronograph • 44mm • Carbon fiber',
  },
];

export const ProductShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const scrollProgress = -rect.top / (rect.height - window.innerHeight);

      const newIndex = Math.min(
        watches.length - 1,
        Math.max(0, Math.floor(scrollProgress * watches.length))
      );

      setActiveIndex(newIndex);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={sectionRef} className="relative bg-white" style={{ height: `${watches.length * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {watches.map((watch, index) => (
          <div
            key={watch.id}
            className={`absolute inset-0 transition-all duration-1000 ${
              activeIndex === index
                ? 'opacity-100 scale-100'
                : activeIndex > index
                ? 'opacity-0 scale-95'
                : 'opacity-0 scale-105'
            }`}
          >
            <div className="relative h-full w-full">
              <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/40" />
              <img
                src={watch.image}
                alt={watch.name}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white px-6">
                  <div className="overflow-hidden">
                    <h2
                      className={`text-6xl md:text-8xl lg:text-9xl font-light tracking-[0.2em] mb-6 transition-all duration-1000 ${
                        activeIndex === index
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-full opacity-0'
                      }`}
                    >
                      {watch.name}
                    </h2>
                  </div>
                  <p
                    className={`text-xl md:text-2xl font-light tracking-[0.3em] mb-8 text-gray-300 transition-all duration-1000 delay-200 ${
                      activeIndex === index
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-8 opacity-0'
                    }`}
                  >
                    {watch.tagline}
                  </p>
                  <p
                    className={`text-sm tracking-[0.2em] text-gray-400 mb-12 transition-all duration-1000 delay-300 ${
                      activeIndex === index
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-8 opacity-0'
                    }`}
                  >
                    {watch.details}
                  </p>
                  <button
                    className={`transition-all duration-1000 delay-500 ${
                      activeIndex === index
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-8 opacity-0'
                    }`}
                  >
                    <span className="text-sm tracking-[0.3em] border border-white/30 px-8 py-3 hover:bg-white hover:text-black transition-all duration-500 inline-block">
                      EXPLORER
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
