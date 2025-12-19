import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ProductShowcase } from './components/ProductShowcase';
import { Craftsmanship } from './components/Craftsmanship';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="antialiased">
      <Navigation />
      <Hero />
      <ProductShowcase />
      <Craftsmanship />
      <Footer />
    </div>
  );
}

export default App;
