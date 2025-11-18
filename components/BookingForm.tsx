
import React, { useState } from 'react';

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    package: 'standard',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({...prev, [name]: value}));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send this data to a server
    console.log('Form Submitted:', formData);
    setIsSubmitted(true);
  };
  
  if(isSubmitted) {
    return (
        <section id="booking" className="py-20 md:py-32 bg-black bg-opacity-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-extrabold text-white">Thank You!</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-teal">
                    Your request has been received. Our team will contact you shortly to confirm your booking.
                </p>
            </div>
        </section>
    );
  }

  return (
    <section id="booking" className="py-20 md:py-32 bg-black bg-opacity-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
            <h2 id="contact" className="text-3xl md:text-4xl font-extrabold text-white">Ready for a Smarter Home?</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
                Fill out the form below to book a free consultation and get a personalized quote.
            </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-12 max-w-xl mx-auto">
            <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
                    <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full bg-white/5 border border-white/10 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm" />
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300">Phone Number</label>
                    <input type="tel" name="phone" id="phone" required value={formData.phone} onChange={handleChange} className="mt-1 block w-full bg-white/5 border border-white/10 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm" />
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
                    <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="mt-1 block w-full bg-white/5 border border-white/10 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm" />
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-gray-300">Address</label>
                    <input type="text" name="address" id="address" required value={formData.address} onChange={handleChange} className="mt-1 block w-full bg-white/5 border border-white/10 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm" />
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="package" className="block text-sm font-medium text-gray-300">Interested Package</label>
                    <select id="package" name="package" value={formData.package} onChange={handleChange} className="mt-1 block w-full bg-brand-dark border border-white/10 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm">
                        <option value="basic">Basic Starter</option>
                        <option value="standard">Standard Home</option>
                        <option value="premium">Premium Villa</option>
                        <option value="consultation">Just Consultation</option>
                    </select>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message (Optional)</label>
                    <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} className="mt-1 block w-full bg-white/5 border border-white/10 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm"></textarea>
                </div>
            </div>
            <div className="mt-8">
                <button type="submit" className="w-full bg-brand-blue text-white font-bold py-3 px-6 rounded-full text-lg hover:scale-105 transform transition-all duration-300 shadow-lg shadow-brand-blue/40">
                    Book My Free Consultation
                </button>
            </div>
        </form>
      </div>
    </section>
  );
};

export default BookingForm;
