
import React from 'react';
import type { Service } from '../types';
import { LightbulbIcon, CameraIcon, PlugIcon, SensorIcon, SpeakerIcon, ThermostatIcon } from './icons/ServiceIcons';

const services: Service[] = [
  {
    icon: LightbulbIcon,
    title: 'Smart Lighting',
    description: 'Automate your lighting with smart switches and bulbs. Control ambiance and save energy effortlessly.',
  },
  {
    icon: CameraIcon,
    title: 'Smart Security',
    description: 'Monitor your home with high-definition cameras, smart locks, and doorbell systems, accessible from anywhere.',
  },
  {
    icon: PlugIcon,
    title: 'Smart Plugs & Outlets',
    description: 'Turn any appliance into a smart device. Control and schedule your electronics with a simple tap.',
  },
  {
    icon: SensorIcon,
    title: 'Motion & Climate Sensors',
    description: 'Enhance automation with sensors that detect motion, temperature, and humidity for a truly responsive home.',
  },
  {
    icon: ThermostatIcon,
    title: 'Smart Thermostats',
    description: 'Optimize your home\'s climate for comfort and efficiency. Control your AC remotely and save on bills.',
  },
  {
    icon: SpeakerIcon,
    title: 'Voice Control Hubs',
    description: 'Integrate all your smart devices with a central voice assistant hub for hands-free control of your home.',
  },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
    const Icon = service.icon;
    return (
        <div className="bg-brand-card p-6 rounded-2xl border border-white/10 shadow-lg hover:border-brand-blue/50 hover:-translate-y-2 transition-all duration-300 group">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-blue/10 mb-6 group-hover:bg-brand-blue/20 transition-colors duration-300">
                <Icon className="h-8 w-8 text-brand-blue" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
            <p className="text-gray-400 text-sm">{service.description}</p>
        </div>
    );
};


const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Our Core Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            We install and configure a wide range of smart devices to build your perfect smart home.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
