import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Isabella Rodriguez',
      title: 'Fashion Influencer',
      content: 'LuxeCouture transformed my vision into the most stunning evening gown. Every detail was perfect, and I felt absolutely radiant. Their attention to detail is unmatched.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 5,
      occasion: 'Red Carpet Event'
    },
    {
      id: 2,
      name: 'Alexander Chen',
      title: 'Business Executive',
      content: 'The custom suits from LuxeCouture have elevated my professional presence. The fit is impeccable, and the quality is outstanding. Truly worth every investment.',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 5,
      occasion: 'Corporate Wardrobe'
    },
    {
      id: 3,
      name: 'Sofia Martinez',
      title: 'Bride',
      content: 'My wedding dress was a dream come true. The team understood my vision perfectly and created something even more beautiful than I imagined. Pure magic!',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 5,
      occasion: 'Wedding Day'
    },
    {
      id: 4,
      name: 'David Thompson',
      title: 'Art Gallery Owner',
      content: 'Working with LuxeCouture for my gallery opening was exceptional. They created pieces that were both artistic and wearable - true works of art.',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 5,
      occasion: 'Gallery Opening'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden"
          >
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-50 to-gold-50 rounded-full -translate-y-16 translate-x-16" />
            
            <div className="relative z-10">
              {/* Quote Icon */}
              <Quote className="h-12 w-12 text-rose-300 mb-6" />
              
              {/* Testimonial Content */}
              <p className="text-xl md:text-2xl text-gray-800 leading-relaxed mb-8 font-light italic">
                "{testimonials[currentIndex].content}"
              </p>
              
              {/* Rating */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-gold-400 fill-current" />
                ))}
              </div>
              
              {/* Client Info */}
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full overflow-hidden ring-4 ring-rose-100">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {testimonials[currentIndex].title}
                  </p>
                  <p className="text-peach-500 text-sm font-medium">
                    {testimonials[currentIndex].occasion}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-center mt-8 space-x-4">
        <button
          onClick={prevTestimonial}
          className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl text-gray-600 hover:text-rose-500 transition-all duration-300 transform hover:-translate-y-1"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        
        {/* Dots Indicator */}
        <div className="flex space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-rose-500 scale-125' 
                  : 'bg-gray-300 hover:bg-rose-300'
              }`}
            />
          ))}
        </div>
        
        <button
          onClick={nextTestimonial}
          className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl text-gray-600 hover:text-rose-500 transition-all duration-300 transform hover:-translate-y-1"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default TestimonialCarousel;