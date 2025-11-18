
import React from 'react';
import type { Package } from '../types';

const packages: Package[] = [
  {
    name: 'Basic Starter',
    price: 'PKR 25,000',
    priceDetails: 'Starting from',
    features: [
      '3 Smart Switches',
      '2 Smart Plugs',
      'Basic Hub Setup',
      'Mobile App Integration',
      '1 Year Support',
    ],
    isPopular: false,
  },
  {
    name: 'Standard Home',
    price: 'PKR 60,000',
    priceDetails: 'Most Popular',
    features: [
      '8 Smart Switches',
      '5 Smart Plugs',
      '1 Smart Security Cam',
      'Advanced Hub Setup',
      'Voice Assistant Config',
      'Energy Monitoring',
      '2 Year Premium Support',
    ],
    isPopular: true,
  },
  {
    name: 'Premium Villa',
    price: 'PKR 120,000+',
    priceDetails: 'Custom Quote',
    features: [
      'Unlimited Devices',
      'Full Home Automation',
      'Smart Thermostats',
      'Complete Security Suite',
      'Multi-room Audio',
      'Personalized Scenes',
      'Lifetime VIP Support',
    ],
    isPopular: false,
  },
];

const CheckIcon: React.FC = () => (
    <svg className="h-6 w-6 text-brand-teal" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
    </svg>
);


const PackageCard: React.FC<{ pkg: Package }> = ({ pkg }) => (
  <div
    className={`relative bg-brand-card p-8 rounded-2xl border transition-all duration-300 flex flex-col ${
      pkg.isPopular ? 'border-brand-blue shadow-2xl shadow-brand-blue/20' : 'border-white/10'
    }`}
  >
    {pkg.isPopular && (
      <div className="absolute top-0 right-8 -translate-y-1/2 bg-brand-blue text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
        Most Popular
      </div>
    )}
    <h3 className="text-2xl font-bold text-white">{pkg.name}</h3>
    <p className="text-gray-400 mt-2">{pkg.priceDetails}</p>
    <div className="mt-4">
      <span className="text-4xl font-extrabold text-white">{pkg.price}</span>
    </div>
    <ul className="mt-8 space-y-4 text-gray-300 flex-grow">
      {pkg.features.map((feature, index) => (
        <li key={index} className="flex items-start">
            <CheckIcon/>
          <span className="ml-3">{feature}</span>
        </li>
      ))}
    </ul>
    <a href="#booking" className={`mt-10 block w-full text-center py-3 px-6 rounded-full font-bold transition-colors duration-300 ${
        pkg.isPopular
          ? 'bg-brand-blue text-white hover:bg-opacity-80 shadow-lg shadow-brand-blue/30'
          : 'bg-white/10 text-white hover:bg-white/20'
      }`}
    >
      Choose Plan
    </a>
  </div>
);


const Packages: React.FC = () => {
  return (
    <section id="packages" className="py-20 md:py-32 bg-black bg-opacity-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Choose Your Smart Package</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Tailored packages to fit every home and budget. Start your smart home journey today.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg) => (
            <PackageCard key={pkg.name} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;

