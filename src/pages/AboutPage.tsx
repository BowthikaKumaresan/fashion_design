import React from "react";
import { motion } from "framer-motion";
import { Heart, Scissors, Palette, Users } from "lucide-react";

const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion",
      description:
        "Every design is infused with love, dedication, and artistic vision.",
    },
    {
      icon: Scissors,
      title: "Precision",
      description:
        "Meticulous attention to detail in every cut, stitch, and finish.",
    },
    {
      icon: Palette,
      title: "Creativity",
      description:
        "Pushing boundaries to create innovative and inspiring designs.",
    },
    {
      icon: Users,
      title: "Partnership",
      description:
        "Collaborating closely with clients to bring their vision to life.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.pexels.com/photos/3965557/pexels-photo-3965557.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Fashion Studio"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-rose-900/80 via-rose-700/60 to-rose-900/80" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6"
        >
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Our <span className="text-gold-300">Story</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Born from a passion for artistry and a vision to redefine elegance,
            we craft dreams into fabric, one stitch at a time.
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Where Vision Meets{" "}
              <span className="text-rose-500">Craftsmanship</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded in the heart of creativity, our fashion house emerged from
              a simple belief: clothing should be more than fabric—it should be
              an expression of your soul.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With over a decade of experience in haute couture, we've dressed
              dreamers, leaders, and visionaries who dare to stand out. Our
              atelier combines traditional techniques with contemporary
              innovation, creating pieces that transcend trends.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 rounded-xl bg-rose-50 shadow-md">
                <div className="text-3xl font-bold text-rose-600 mb-2">
                  500+
                </div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center p-6 rounded-xl bg-gold-50 shadow-md">
                <div className="text-3xl font-bold text-gold-600 mb-2">10+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.pexels.com/photos/1457983/pexels-photo-1457983.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Designer at work"
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-rose-25 to-cream-25">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-6"
          >
            Our <span className="text-rose-500">Values</span>
          </motion.h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-16">
            The principles that guide every thread, every design, every
            creation.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-white shadow-lg hover:shadow-rose-100/50 hover:-translate-y-2 transform transition-all duration-300"
              >
                <value.icon className="h-12 w-12 text-rose-500 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-gradient-to-r from-rose-500 via-rose-600 to-gold-500">
        <div className="max-w-4xl mx-auto text-center px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-white mb-6"
          >
            Our <span className="text-gold-300">Vision</span>
          </motion.h2>
          <p className="text-2xl text-white/90 leading-relaxed">
            To create a world where fashion is not just about following trends,
            but about expressing individuality, celebrating uniqueness, and
            empowering confidence. Every piece we create is a work of art that
            tells a story—your story.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;

