import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled ? 'bg-black/90 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="text-white text-2xl font-light tracking-[0.3em]">
            Glamour Time
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" strokeWidth={1} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1} />
            )}
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-black z-40 transition-all duration-700 ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="h-full flex items-center justify-center">
          <div className="text-center space-y-8">
            {['COLLECTION', 'CRAFTSMANSHIP', 'HERITAGE', 'CONTACT'].map((item, i) => (
              <div
                key={item}
                className={`transition-all duration-700 ${
                  isMenuOpen
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <button className="text-white text-4xl md:text-5xl font-light tracking-[0.3em] hover:text-gray-400 transition-colors duration-300">
                  {item}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
