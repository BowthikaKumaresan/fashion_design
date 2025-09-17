import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Heart, Sparkles } from 'lucide-react';

const CollectionsPage = () => {
  const [activeCollection, setActiveCollection] = useState(0);

  const collections = [
    {
      id: 1,
      title: 'Ethereal Dreams',
      subtitle: 'Spring/Summer 2024',
      description: 'Flowing silhouettes that capture the essence of morning mist and golden sunbeams',
      price: 'From $1,200',
      image: 'https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Silk Blend Fabrics', 'Hand-Embroidered Details', 'Custom Tailoring'],
      color: 'from-rose-200 to-gold-200'
    },
    {
      id: 2,
      title: 'Urban Sophistication',
      subtitle: 'Fall/Winter 2024',
      description: 'Sharp lines and contemporary cuts for the modern fashion-forward individual',
      price: 'From $1,500',
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Premium Wool', 'Architectural Design', 'Versatile Styling'],
      color: 'from-gray-200 to-rose-200'
    },
    {
      id: 3,
      title: 'Celestial Romance',
      subtitle: 'Evening Collection',
      description: 'Enchanting evening wear that makes every moment feel like a fairy tale',
      price: 'From $2,000',
      image: 'https://images.pexels.com/photos/1457983/pexels-photo-1457983.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Beaded Embellishments', 'Luxury Fabrics', 'Red Carpet Ready'],
      color: 'from-gold-200 to-rose-200'
    },
    {
      id: 4,
      title: 'Minimalist Chic',
      subtitle: 'Capsule Collection',
      description: 'Clean lines and timeless elegance for the discerning minimalist',
      price: 'From $800',
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Sustainable Materials', 'Timeless Design', 'Versatile Pieces'],
      color: 'from-cream-200 to-gray-200'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-rose-25 to-cream-25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Sparkles className="h-16 w-16 text-rose-500 mx-auto mb-6" />
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="text-gray-800">Signature</span>
              <br />
              <span className="bg-gradient-to-r from-rose-500 to-gold-500 bg-clip-text text-transparent">
                Collections
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Discover our curated collections where each piece tells a story of elegance, 
              innovation, and timeless beauty
            </p>
          </motion.div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {collections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onHoverStart={() => setActiveCollection(index)}
              >
                <div className="relative overflow-hidden rounded-3xl">
                  {/* Image Container */}
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={collection.image}
                      alt={collection.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      viewport={{ once: true }}
                    >
                      <div className="text-white/80 text-sm font-medium mb-2">
                        {collection.subtitle}
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        {collection.title}
                      </h3>
                      <p className="text-white/90 text-lg mb-6 leading-relaxed">
                        {collection.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-white">
                          {collection.price}
                        </span>
                        <button className="group/btn flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-white hover:bg-white/30 transition-all duration-300">
                          <span className="font-medium">Explore</span>
                          <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
                        </button>
                      </div>
                    </motion.div>
                  </div>

                  {/* Floating Elements */}
                  <motion.div
                    className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Heart className="h-6 w-6 text-white" />
                  </motion.div>
                </div>

                {/* Features Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  className={`mt-6 p-6 rounded-2xl bg-gradient-to-r ${collection.color} group-hover:shadow-lg transition-all duration-300`}
                >
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">Key Features</h4>
                  <div className="space-y-2">
                    {collection.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-rose-500" />
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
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
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Create Something Extraordinary?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Let's discuss your vision and bring your dream design to life
            </p>
            <button className="inline-flex items-center px-8 py-4 bg-white text-rose-600 font-semibold rounded-full text-lg hover:bg-cream-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Book a Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CollectionsPage;