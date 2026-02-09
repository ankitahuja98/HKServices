import CarRides from './CarRides';
import CleaningPackages from './CleaningPackages';
import DryClean from './DryClean';

const Services = ({ cars, cleaningPackages, dryCleanPackages }) => {
  return (
    <section id="services" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
              Our Premium Services
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Comprehensive car solutions tailored to your needs
          </p>
        </div>

        {/* Service Sections */}
        <div className="space-y-24">
          <CarRides cars={cars} />
          <CleaningPackages packages={cleaningPackages} />
          <DryClean packages={dryCleanPackages} />
        </div>
      </div>
    </section>
  );
};

export default Services;
