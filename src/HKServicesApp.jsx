import { useState, useEffect, useRef } from 'react';

// Main App Component
const HKServicesApp = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => setLoading(false), 1000);
  }, []);

  // Embedded data (normally would be fetched from data.json)
  const data = {
    company: {
      name: "HKServices",
      tagline: "Premium Car Services at Your Doorstep",
      phone: "+91 98765 43210",
      email: "contact@hkservices.com",
      address: "Serving Delhi, Haryana, Punjab, Faridabad & NCR"
    },
    navigation: [
      { id: "home", label: "Home", href: "#home" },
      { id: "services", label: "Services", href: "#services" },
      { id: "about", label: "About Us", href: "#about" },
      { id: "contact", label: "Contact", href: "#contact" }
    ],
    hero: {
      title: "Premium Car Services at Your Doorstep",
      subtitle: "Experience luxury, reliability, and convenience with our comprehensive car solutions across Delhi NCR",
      cta: [
        { label: "Book Ride", type: "primary", href: "#services" },
        { label: "View Services", type: "secondary", href: "#services" }
      ]
    },
    cars: [
      {
        id: 1,
        name: "Luxury Sedan",
        model: "Mercedes E-Class / BMW 5 Series",
        image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80",
        pricePerKm: 20,
        availability: ["Delhi", "Haryana", "Punjab", "Faridabad", "Gurgaon"],
        features: ["Premium Comfort", "Professional Driver", "AC", "GPS Enabled"]
      },
      {
        id: 2,
        name: "Executive SUV",
        model: "Toyota Fortuner / Ford Endeavour",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80",
        pricePerKm: 18,
        availability: ["Delhi", "Haryana", "Punjab", "Faridabad", "Noida"],
        features: ["Spacious", "7 Seater", "AC", "Entertainment System"]
      },
      {
        id: 3,
        name: "Business Class",
        model: "Honda City / Hyundai Verna",
        image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&q=80",
        pricePerKm: 15,
        availability: ["Delhi", "Haryana", "Faridabad", "Ghaziabad"],
        features: ["Comfortable", "Fuel Efficient", "AC", "Music System"]
      }
    ],
    cleaningPackages: [
      {
        id: 1,
        name: "Essential Wash",
        price: 199,
        popular: false,
        features: ["Outer body wash", "Soap cleaning", "Expert polish", "Tyre cleaning", "Window cleaning"]
      },
      {
        id: 2,
        name: "Deep Clean",
        price: 499,
        popular: true,
        features: ["Complete outer body wash", "Deep cleaning", "Full body polish", "Underbody wash", "Alloy wheel polish", "Dashboard cleaning"]
      },
      {
        id: 3,
        name: "Premium Shine",
        price: 999,
        popular: false,
        features: ["Vacuum deep clean", "Interior polish", "Exterior polish", "Engine bay cleaning", "Wax coating", "Tyre shine", "Air freshener"]
      },
      {
        id: 4,
        name: "Ultimate Care",
        price: 1999,
        popular: false,
        features: ["Complimentary pick & drop", "Vacuum deep clean", "Full interior & exterior polish", "Ceramic coating", "Foot mat paper", "Complimentary Godrej fragrance", "Headlight restoration", "30-day shine guarantee"]
      }
    ],
    dryCleanPackages: [
      {
        id: 1,
        name: "Basic Interior",
        price: 299,
        description: "Interior vacuum cleaning only (seats not cleaned)",
        features: ["Vacuum cleaning floor", "Vacuum cleaning dashboard", "Vacuum cleaning door panels", "Basic dust removal"]
      },
      {
        id: 2,
        name: "Premium Interior",
        price: 599,
        description: "Complete interior cleaning including seats, mats, and full interior polish",
        features: ["Complete seat cleaning", "Mat deep cleaning", "Full interior polish", "Dashboard detailing", "Door panel cleaning", "Leather conditioning", "Odor removal treatment"]
      }
    ],
    about: {
      title: "About HKServices",
      description: "HKServices is your trusted partner for premium car services across North India. With years of experience in the automotive service industry, we pride ourselves on delivering exceptional quality and customer satisfaction.",
      mission: "Our mission is to provide reliable, affordable, and premium car services that exceed customer expectations.",
      values: [
        { title: "Professional Excellence", description: "Certified technicians and trained chauffeurs" },
        { title: "Customer First", description: "Your satisfaction is our priority" },
        { title: "Affordable Luxury", description: "Premium services at competitive prices" },
        { title: "Wide Coverage", description: "Serving Delhi, Haryana, Punjab, Faridabad, and NCR" }
      ],
      stats: [
        { value: "10,000+", label: "Happy Customers" },
        { value: "50,000+", label: "Rides Completed" },
        { value: "15,000+", label: "Cars Cleaned" },
        { value: "4.9/5", label: "Customer Rating" }
      ]
    },
    contact: {
      title: "Get in Touch",
      subtitle: "Have questions? We'd love to hear from you.",
      phone: "+91 98765 43210",
      email: "contact@hkservices.com",
      cities: ["Delhi", "Faridabad", "Gurgaon", "Noida", "Ghaziabad", "Haryana", "Punjab"]
    }
  };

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

  return (
    <div className="bg-slate-950 text-slate-100 font-sans">
      <Navbar navigation={data.navigation} company={data.company} />
      <Hero hero={data.hero} />
      <Services 
        cars={data.cars} 
        cleaningPackages={data.cleaningPackages}
        dryCleanPackages={data.dryCleanPackages}
      />
      <About about={data.about} />
      <Contact contact={data.contact} />
      <Footer company={data.company} navigation={data.navigation} />
      
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
        
        .font-sans {
          font-family: 'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

// Navbar Component
const Navbar = ({ navigation, company }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const smoothScroll = (e, href) => {
    e.preventDefault();
    const element = document.getElementById(href.replace('#', ''));
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-slate-950/95 backdrop-blur-md shadow-lg shadow-amber-500/5' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a href="#home" onClick={(e) => smoothScroll(e, '#home')} className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-slate-950">HK</span>
              </div>
              <div className="absolute inset-0 bg-amber-500 rounded-lg blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
            </div>
            <div className="hidden sm:block">
              <span className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                {company.name}
              </span>
            </div>
          </a>

          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => smoothScroll(e, item.href)}
                className="px-4 py-2 rounded-lg text-slate-300 hover:text-amber-400 hover:bg-slate-900/50 transition-all duration-300 font-medium relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-slate-900/50 transition-colors">
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-amber-400 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-full h-0.5 bg-amber-400 transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-full h-0.5 bg-amber-400 transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
      </div>

      <div className={`md:hidden transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pb-4 bg-slate-950/95 backdrop-blur-md border-t border-slate-800">
          {navigation.map((item) => (
            <a key={item.id} href={item.href} onClick={(e) => smoothScroll(e, item.href)} className="block px-4 py-3 rounded-lg text-slate-300 hover:text-amber-400 hover:bg-slate-900/50 transition-all duration-300 font-medium">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

// Hero Component
const Hero = ({ hero }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(true); }, []);

  const smoothScroll = (href) => {
    const element = document.getElementById(href.replace('#', ''));
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-slate-950">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(251,191,36,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(251,191,36,0.03)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className={`transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-6 py-2 mb-8">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
            <span className="text-amber-400 text-sm font-medium tracking-wide">PREMIUM CAR SERVICES</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
              {hero.title}
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">{hero.subtitle}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {hero.cta.map((button, index) => (
              <button
                key={index}
                onClick={() => smoothScroll(button.href)}
                className={`group relative px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                  button.type === 'primary'
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50'
                    : 'bg-slate-900/50 text-amber-400 border-2 border-amber-500/30 hover:bg-slate-900 hover:border-amber-500'
                }`}
              >
                <span className="relative z-10">{button.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-slate-400">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              <span>4.9/5 Rating</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span>10,000+ Happy Customers</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-amber-400/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-amber-400 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

// Services Component
const Services = ({ cars, cleaningPackages, dryCleanPackages }) => {
  return (
    <section id="services" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
              Our Premium Services
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">Comprehensive car solutions tailored to your needs</p>
        </div>

        <div className="space-y-24">
          <CarRides cars={cars} />
          <CleaningPackages packages={cleaningPackages} />
          <DryClean packages={dryCleanPackages} />
        </div>
      </div>
    </section>
  );
};

// CarRides Component
const CarRides = ({ cars }) => {
  return (
    <div className="relative">
      <div className="mb-12">
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex items-center justify-center w-12 h-12 bg-amber-500/10 rounded-xl">
            <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/>
            </svg>
          </div>
          <h3 className="text-3xl font-bold text-amber-400">Car Ride Booking</h3>
        </div>
        <p className="text-slate-400 text-lg ml-16">Choose from our premium fleet of vehicles</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          <div key={car.id} className="group relative bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10">
            <div className="relative h-48 overflow-hidden bg-slate-800">
              <img src={car.image} alt={car.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"/>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-amber-500 text-slate-950 px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                ₹{car.pricePerKm}/km
              </div>
            </div>

            <div className="p-6">
              <h4 className="text-xl font-bold text-slate-100 mb-1">{car.name}</h4>
              <p className="text-amber-400 text-sm mb-4">{car.model}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {car.features.map((feature, idx) => (
                  <span key={idx} className="px-3 py-1 bg-slate-800/50 text-slate-300 text-xs rounded-full border border-slate-700">
                    {feature}
                  </span>
                ))}
              </div>

              <div className="border-t border-slate-800 pt-4">
                <p className="text-xs text-slate-500 mb-2">Available in:</p>
                <div className="flex flex-wrap gap-1">
                  {car.availability.map((city, idx) => (
                    <span key={idx} className="text-xs text-slate-400">
                      {city}{idx < car.availability.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </div>
              </div>

              <button className="mt-4 w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/20">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// CleaningPackages Component
const CleaningPackages = ({ packages }) => {
  return (
    <div className="relative">
      <div className="mb-12">
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex items-center justify-center w-12 h-12 bg-amber-500/10 rounded-xl">
            <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
            </svg>
          </div>
          <h3 className="text-3xl font-bold text-amber-400">Car Cleaning Packages</h3>
        </div>
        <p className="text-slate-400 text-lg ml-16">Professional cleaning services to keep your car spotless</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {packages.map((pkg) => (
          <div key={pkg.id} className={`relative rounded-2xl overflow-hidden transition-all duration-500 transform hover:-translate-y-3 ${
            pkg.popular 
              ? 'bg-gradient-to-br from-amber-500/20 to-amber-600/10 border-2 border-amber-500 shadow-2xl shadow-amber-500/20' 
              : 'bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10'
          }`}>
            {pkg.popular && (
              <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-4 py-1 text-xs font-bold rounded-bl-xl">
                MOST POPULAR
              </div>
            )}

            <div className="p-6">
              <h4 className="text-2xl font-bold text-slate-100 mb-2">{pkg.name}</h4>
              <div className="mb-6">
                <span className="text-4xl font-bold text-amber-400">₹{pkg.price}</span>
              </div>

              <ul className="space-y-3 mb-6">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-slate-300 text-sm">
                    <svg className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                pkg.popular
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 shadow-lg shadow-amber-500/30'
                  : 'bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/30 hover:border-amber-500'
              }`}>
                Choose Plan
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// DryClean Component
const DryClean = ({ packages }) => {
  return (
    <div className="relative">
      <div className="mb-12">
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex items-center justify-center w-12 h-12 bg-amber-500/10 rounded-xl">
            <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <h3 className="text-3xl font-bold text-amber-400">Car Dry Clean (Interior)</h3>
        </div>
        <p className="text-slate-400 text-lg ml-16">Deep interior cleaning for a fresh, comfortable drive</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {packages.map((pkg) => (
          <div key={pkg.id} className="group relative bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="text-2xl font-bold text-slate-100 mb-2">{pkg.name}</h4>
                  <p className="text-slate-400 text-sm">{pkg.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-amber-400">₹{pkg.price}</div>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center">
                      <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <span className="text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/40">
                Book Service
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// About Component
const About = ({ about }) => {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-slate-900 relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
              {about.title}
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">{about.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {about.values.map((value, index) => (
            <div key={index} className="group bg-gradient-to-br from-slate-900 to-slate-950 rounded-xl p-6 border border-slate-800 hover:border-amber-500/50 transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <h4 className="text-xl font-bold text-slate-100 mb-2">{value.title}</h4>
              <p className="text-slate-400 text-sm">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/5 rounded-2xl p-8 border border-amber-500/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {about.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-amber-400 mb-2">{stat.value}</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Component
const Contact = ({ contact }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
              {contact.title}
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">{contact.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-8 border border-slate-800">
            <h3 className="text-2xl font-bold text-amber-400 mb-6">Send us a Message</h3>
            
            {submitted ? (
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6 text-center">
                <svg className="w-16 h-16 text-amber-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <h4 className="text-xl font-bold text-amber-400 mb-2">Message Sent!</h4>
                <p className="text-slate-400">We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 resize-none"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/30"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-8 border border-slate-800">
              <h3 className="text-2xl font-bold text-amber-400 mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-300 font-semibold mb-1">Phone</h4>
                    <p className="text-amber-400">{contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-300 font-semibold mb-1">Email</h4>
                    <p className="text-amber-400">{contact.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-8 border border-slate-800">
              <h3 className="text-2xl font-bold text-amber-400 mb-6">We Serve</h3>
              <div className="flex flex-wrap gap-3">
                {contact.cities.map((city, index) => (
                  <span key={index} className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:border-amber-500/50 hover:text-amber-400 transition-all">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = ({ company, navigation }) => {
  const smoothScroll = (href) => {
    const element = document.getElementById(href.replace('#', ''));
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold text-slate-950">HK</span>
                </div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                {company.name}
              </span>
            </div>
            <p className="text-slate-400 mb-4 max-w-md">
              Your trusted partner for premium car services. Experience luxury, reliability, and convenience across Delhi NCR.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-100 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => smoothScroll(item.href)}
                    className="text-slate-400 hover:text-amber-400 transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-slate-400 text-sm">
            © 2026 {company.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default HKServicesApp;
