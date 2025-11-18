
import React from 'react';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    quote: 'Aura Smart Homes completely transformed our living experience. The installation was professional and quick. Highly recommended for anyone in Lahore!',
    author: 'Ahmed Khan',
    location: 'Lahore, Pakistan',
    avatarUrl: 'https://picsum.photos/100/100?random=10',
  },
  {
    quote: 'I can now control my entire house from my phone. The energy monitoring feature has already helped me save on my electricity bill. Fantastic service!',
    author: 'Fatima Ali',
    location: 'Karachi, Pakistan',
    avatarUrl: 'https://picsum.photos/100/100?random=11',
  },
  {
    quote: 'The team was incredibly knowledgeable and helped me choose the perfect package for my apartment in Islamabad. The futuristic feel is just amazing.',
    author: 'Zainab Malik',
    location: 'Islamabad, Pakistan',
    avatarUrl: 'https://picsum.photos/100/100?random=12',
  },
];

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-brand-card p-8 rounded-2xl border border-white/10 shadow-lg flex flex-col h-full">
        <p className="text-gray-300 flex-grow">"{testimonial.quote}"</p>
        <div className="mt-6 flex items-center">
            <img className="h-12 w-12 rounded-full object-cover" src={testimonial.avatarUrl} alt={testimonial.author} />
            <div className="ml-4">
                <p className="font-bold text-white">{testimonial.author}</p>
                <p className="text-sm text-gray-400">{testimonial.location}</p>
            </div>
        </div>
    </div>
);


const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Loved by Homeowners Across Pakistan</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Here's what our satisfied customers have to say about their new smart homes.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.author} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
