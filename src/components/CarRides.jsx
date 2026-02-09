import { useState } from 'react';

const CarRides = ({ cars }) => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div className="relative">
      {/* Background Accent */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
      
      <div className="relative">
        {/* Section Title */}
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

        {/* Car Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car, index) => (
            <div
              key={car.id}
              onMouseEnter={() => setHoveredCard(car.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden bg-slate-800">
                <img 
                  src={car.image} 
                  alt={car.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-amber-500 text-slate-950 px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  ₹{car.pricePerKm}/km
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h4 className="text-xl font-bold text-slate-100 mb-1">{car.name}</h4>
                <p className="text-amber-400 text-sm mb-4">{car.model}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {car.features.map((feature, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 bg-slate-800/50 text-slate-300 text-xs rounded-full border border-slate-700"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Availability */}
                <div className="border-t border-slate-800 pt-4">
                  <p className="text-xs text-slate-500 mb-2">Available in:</p>
                  <div className="flex flex-wrap gap-1">
                    {car.availability.map((city, idx) => (
                      <span 
                        key={idx}
                        className="text-xs text-slate-400"
                      >
                        {city}{idx < car.availability.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Book Button */}
                <button className="mt-4 w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/20">
                  Book Now
                </button>
              </div>

              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 bg-amber-500/5 pointer-events-none transition-opacity duration-300 ${
                hoveredCard === car.id ? 'opacity-100' : 'opacity-0'
              }`}></div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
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

export default CarRides;
