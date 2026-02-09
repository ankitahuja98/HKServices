const CleaningPackages = ({ packages }) => {
  return (
    <div className="relative">
      {/* Background Accent */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
      
      <div className="relative">
        {/* Section Title */}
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

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <div
              key={pkg.id}
              className={`relative rounded-2xl overflow-hidden transition-all duration-500 transform hover:-translate-y-3 ${
                pkg.popular 
                  ? 'bg-gradient-to-br from-amber-500/20 to-amber-600/10 border-2 border-amber-500 shadow-2xl shadow-amber-500/20' 
                  : 'bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10'
              }`}
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-4 py-1 text-xs font-bold rounded-bl-xl">
                  MOST POPULAR
                </div>
              )}

              <div className="p-6">
                {/* Package Name */}
                <h4 className="text-2xl font-bold text-slate-100 mb-2">{pkg.name}</h4>
                
                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-bold text-amber-400">₹{pkg.price}</span>
                </div>

                {/* Features List */}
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

                {/* Book Button */}
                <button className={`w-full font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 shadow-lg shadow-amber-500/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/30 hover:border-amber-500'
                }`}>
                  Choose Plan
                </button>
              </div>

              {/* Bottom Accent Line */}
              <div className={`h-1 ${pkg.popular ? 'bg-gradient-to-r from-amber-500 to-amber-600' : 'bg-slate-800'}`}></div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-slate-400 text-sm">
            All packages include professional service · <span className="text-amber-400">Satisfaction guaranteed</span>
          </p>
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

export default CleaningPackages;
