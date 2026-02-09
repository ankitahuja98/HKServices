import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data.json')
      .then(res => res.json())
      .then(jsonData => {
        setData(jsonData);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading data:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-amber-500 text-lg font-medium">Loading HKServices...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <p className="text-red-500">Error loading data</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 text-slate-100">
      <Navbar navigation={data.navigation} company={data.company} />
      <Hero hero={data.hero} />
      <Services 
        cars={data.cars} 
        cleaningPackages={data.cleaningPackages}
        dryCleanPackages={data.dryCleanPackages}
      />
      <About about={data.about} />
      <Contact contact={data.contact} />
      <Footer 
        company={data.company} 
        navigation={data.navigation}
        terms={data.terms}
      />
    </div>
  );
}

export default App;
