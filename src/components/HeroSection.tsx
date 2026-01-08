'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Leaf } from 'lucide-react';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen bg-light-gradient relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border border-navy-blue rounded-full"></div>
        <div className="absolute bottom-40 left-20 w-16 h-16 border border-slate-gray rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-12 gap-8 items-center min-h-screen">
          {/* Left Content - 7 columns (58%) */}
          <motion.div
            className="lg:col-span-7 text-left lg:pr-8 relative z-20"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-pure-white backdrop-blur-sm border border-pale-blue rounded-full px-6 py-2 mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Leaf className="w-5 h-5 text-accent-red" />
              <span className="text-navy-blue font-montserrat font-medium text-sm">
                Sustainable Solutions
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-montserrat font-bold text-navy-blue mb-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Transforming{' '}
              <span className="text-accent-red">
                Waste
              </span>
              ,<br />
              Sustaining{' '}
              <span className="text-accent-red">
                Life
              </span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-slate-gray mb-10 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Leading India's sustainable future through advanced waste management 
              and premium industrial lubricants. RSPCB-authorized hazardous waste 
              incineration facility ensuring environmental compliance.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.button
                className="bg-red-gradient text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg flex items-center justify-center gap-3 hover:shadow-xl transition-all duration-300 group"
                whileHover={{ 
                  scale: 1.02, 
                  boxShadow: "0 20px 40px rgba(196, 22, 28, 0.3)" 
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Leaf className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                Incineration Facility
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>

              <motion.button
                className="border-2 border-navy-blue text-navy-blue px-8 py-4 rounded-full font-montserrat font-semibold text-lg hover:bg-navy-blue hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Our Products
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-gray border-opacity-20"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <div className="text-left">
                <div className="text-3xl md:text-4xl font-bold text-accent-red font-montserrat mb-1">15+</div>
                <div className="text-slate-gray text-sm font-medium">Years Experience</div>
              </div>
              <div className="text-left">
                <div className="text-3xl md:text-4xl font-bold text-accent-red font-montserrat mb-1">500+</div>
                <div className="text-slate-gray text-sm font-medium">Clients Served</div>
              </div>
              <div className="text-left">
                <div className="text-3xl md:text-4xl font-bold text-accent-red font-montserrat mb-1">100%</div>
                <div className="text-slate-gray text-sm font-medium">Eco-Friendly</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right space for tree - maintains grid but tree positioned absolutely */}
          <div className="lg:col-span-5 relative h-screen">
            {/* This maintains the grid structure */}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-8 z-30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-navy-blue border-opacity-30 rounded-full flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-3 bg-accent-red rounded-full mt-2"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>

      {/* Tree positioned to show half, cut off at right edge */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-5 tree-container">
        <motion.div
          className="absolute pointer-events-none"
          style={{ 
            width: '112vh', // 40% bigger: 80vh * 1.4 = 112vh
            height: '100%', // Full height of hero section
            right: '-44.8vh', // Position for 60% visible: 112vh * 0.4 = 44.8vh cut off
            top: '0',
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          <motion.div
            className="w-full h-full relative"
            animate={{ 
              y: [0, -8, 0], // Gentle floating motion
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          >
            <Image
              src="/Golden_tree.png"
              alt="Golden Tree"
              fill
              className="object-contain"
              style={{
                objectPosition: 'center center',
              }}
              priority
              sizes="112vh"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;