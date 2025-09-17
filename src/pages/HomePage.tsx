import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Award, Sparkles, Play } from 'lucide-react';
import TestimonialCarousel from '../components/TestimonialCarousel';

const HomePage = () => {
  const features = [
    {
      icon: Star,
      title: 'Wear Your Personality',
      description: 'Each piece reflects your unique story through bespoke craftsmanship'
    },
    {
      icon: Users,
      title: 'Designed to Inspire',
      description: 'Fashion that empowers confidence and celebrates individuality'
    },
    {
      icon: Award,
      title: 'Elegance Redefined',
      description: 'Timeless sophistication meets contemporary innovation'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Hero Images with Parallax */}
        <div className="absolute inset-0">
          <div className="grid grid-cols-3 h-full">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="relative overflow-hidden"
            >
              <img
                src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Fashion Model"
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-10000"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-rose-500/20 to-rose-800/60" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="relative overflow-hidden"
            >
              <img
                src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Luxury Fabric"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-8000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-600/40 via-transparent to-rose-400/30" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.3, delay: 0.8 }}
              className="relative overflow-hidden"
            >
              <img
                src="https://images.pexels.com/photos/1457983/pexels-photo-1457983.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Runway Fashion"
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-12000"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-rose-700/50 to-rose-500/30" />
            </motion.div>
          </div>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-rose-900/80 via-rose-800/60 to-rose-900/80" />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 right-20 w-32 h-32 bg-gold-200/20 rounded-full backdrop-blur-sm"
            animate={{ scale: [1, 1.2, 1], rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-32 left-16 w-24 h-24 bg-cream-200/20 rounded-full backdrop-blur-sm"
            animate={{ scale: [1.2, 1, 1.2], rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute top-1/3 left-1/4 w-16 h-16 bg-white/10 rounded-full backdrop-blur-sm"
            animate={{ y: [-20, 20, -20] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6"
          >
            <div className="relative inline-block mb-6">
              <Sparkles className="h-20 w-20 text-gold-400 mx-auto" />
              <motion.div
                className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full"
                animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <h1 className="text-7xl md:text-9xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-white via-gold-300 to-cream-200 bg-clip-text text-transparent drop-shadow-2xl">
                Elegance
              </span>
              <br />
              <span className="text-white drop-shadow-2xl">Redefined</span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xl md:text-3xl text-white/90 mb-10 leading-relaxed font-light"
          >
            <span className="block mb-2">Crafting Dreams into Fabrics</span>
            <span className="text-gold-300">Designs That Speak Before You Do</span>
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link
              to="/collections"
              className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-rose-500 to-rose-600 text-white font-semibold rounded-full text-xl hover:from-rose-600 hover:to-rose-700 transition-all duration-300 shadow-2xl hover:shadow-rose-500/50 transform hover:-translate-y-2 hover:scale-105"
            >
              Discover Your Style
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
            
            <button className="group inline-flex items-center px-8 py-5 bg-white/10 backdrop-blur-sm text-white font-medium rounded-full text-lg hover:bg-white/20 transition-all duration-300 border border-white/30 hover:border-white/50">
              <Play className="mr-3 h-5 w-5" />
              Watch Our Story
            </button>
          </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Where Fashion Meets
              <span className="text-rose-500"> Soul</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Every thread weaves a story, every silhouette speaks your truth
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group p-8 rounded-2xl bg-gradient-to-br from-rose-25 to-cream-50 hover:from-rose-50 hover:to-cream-75 transition-all duration-300 hover:shadow-lg hover:shadow-rose-100/50 transform hover:-translate-y-2"
              >
                <feature.icon className="h-12 w-12 text-rose-500 mb-6 group-hover:text-gold-500 transition-colors duration-300 flex justify-center w-full" />
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-rose-25 to-cream-25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Voices of
              <span className="text-rose-500"> Elegance</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              What our cherished clients say about their transformative experiences
            </p>
          </motion.div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-rose-500 via-rose-600 to-gold-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8">
              Ready to Transform?
            </h2>
            <p className="text-2xl text-white/90 mb-10 leading-relaxed">
              Let us weave your dreams into wearable art
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-10 py-5 bg-white text-rose-600 font-semibold rounded-full text-xl hover:bg-cream-50 transition-all duration-300 shadow-2xl hover:shadow-white/30 transform hover:-translate-y-2 hover:scale-105"
            >
              Start Your Journey
              <ArrowRight className="ml-3 h-6 w-6" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;