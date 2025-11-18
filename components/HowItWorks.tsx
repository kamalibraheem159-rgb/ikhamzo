
import React from 'react';

const Step: React.FC<{ number: string; title: string; description: string }> = ({ number, title, description }) => (
  <div className="relative pl-12">
    <div className="absolute left-0 top-0 flex items-center justify-center h-10 w-10 rounded-full border-2 border-brand-blue text-brand-blue font-bold text-xl">
      {number}
    </div>
    <h3 className="text-xl font-bold text-white">{title}</h3>
    <p className="mt-2 text-gray-400">{description}</p>
  </div>
);

const HowItWorks: React.FC = () => {
  return (
    <section id="howitworks" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">From Traditional to Smart in 3 Steps</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Our process is designed to be simple, fast, and non-intrusive.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-12">
            <div className="relative">
              <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-white/10 hidden md:block"></div>
              <div className="space-y-16">
                 <Step 
                  number="1"
                  title="Consult & Design"
                  description="We start with a free consultation to understand your needs, assess your home, and design a custom smart solution that fits your lifestyle and budget."
                />
                <Step 
                  number="2"
                  title="Professional Installation"
                  description="Our certified technicians will install and configure all your smart devices with minimal disruption to your daily routine, ensuring everything works perfectly."
                />
                <Step 
                  number="3"
                  title="Support & Training"
                  description="We'll walk you through your new smart home, show you how to use the app and voice commands, and provide ongoing support for any questions you have."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
