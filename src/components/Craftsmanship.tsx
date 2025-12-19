export const Craftsmanship = () => {
  return (
    <section className="bg-black text-white py-32 px-6">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-8">
            <h2 className="text-5xl md:text-7xl font-light tracking-[0.2em]">
              CRAFTSMANSHIP
            </h2>
            <div className="w-16 h-px bg-gradient-to-r from-amber-600/50 to-transparent" />
            <p className="text-lg font-light leading-relaxed text-gray-400 tracking-wide">
              Each timepiece is meticulously crafted by master horologists,
              combining centuries-old techniques with contemporary innovation.
              A testament to precision, patience, and passion.
            </p>
          </div>
          <div className="relative h-[500px] overflow-hidden group">
            <img
              src="https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Watch detail"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              number: '72',
              label: 'HOURS',
              desc: 'Handcrafted assembly time',
            },
            {
              number: '156',
              label: 'COMPONENTS',
              desc: 'Precision-engineered parts',
            },
            {
              number: '∞',
              label: 'LEGACY',
              desc: 'Built to last generations',
            },
          ].map((stat) => (
            <div key={stat.label} className="text-center space-y-4 group">
              <div className="text-6xl md:text-7xl font-light tracking-wider group-hover:text-amber-600/70 transition-colors duration-500">
                {stat.number}
              </div>
              <div className="text-sm tracking-[0.3em] text-gray-500">
                {stat.label}
              </div>
              <div className="text-gray-600 text-sm font-light">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
