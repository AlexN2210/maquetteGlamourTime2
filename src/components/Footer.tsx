export const Footer = () => {
  return (
    <footer className="bg-black text-white py-16 px-6 border-t border-white/10">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-light tracking-[0.3em] mb-6">GLAMOUR TIME</h3>
            <p className="text-sm text-gray-500 font-light leading-relaxed">
              Redefining contemporary horology through innovation and artistry.
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.3em] mb-6 text-gray-500">
              EXPLORER
            </h4>
            <ul className="space-y-3">
              {['Collection', 'Craftsmanship', 'Heritage', 'Boutiques'].map((item) => (
                <li key={item}>
                  <button className="text-sm font-light hover:text-gray-400 transition-colors duration-300">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.3em] mb-6 text-gray-500">
              CONNECT
            </h4>
            <ul className="space-y-3">
              {['Instagram', 'Facebook', 'YouTube'].map((item) => (
                <li key={item}>
                  <button className="text-sm font-light hover:text-gray-400 transition-colors duration-300">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600 tracking-wider">
            © 2025 GLAMOUR TIME. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <button className="text-xs text-gray-600 hover:text-gray-400 transition-colors tracking-wider">
              PRIVACY
            </button>
            <button className="text-xs text-gray-600 hover:text-gray-400 transition-colors tracking-wider">
              TERMS
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
