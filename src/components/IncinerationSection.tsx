'use client';

import { motion } from 'framer-motion';
import { Flame, Shield, Recycle, Award, Thermometer, Zap, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const IncinerationSection = () => {
  const features = [
    {
      icon: <Flame className="w-8 h-8" />,
      title: "High-Temperature Incineration",
      description: "Advanced thermal treatment at 1100°C+ ensuring complete destruction of hazardous compounds",
      stat: "1100°C+"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "RSPCB Authorized",
      description: "Fully licensed and compliant with Rajasthan State Pollution Control Board regulations",
      stat: "100% Compliant"
    },
    {
      icon: <Recycle className="w-8 h-8" />,
      title: "Waste-to-Energy",
      description: "Converting hazardous waste into clean energy while maintaining zero harmful emissions",
      stat: "Zero Emissions"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "ISO Certified",
      description: "International standards for environmental management and quality assurance",
      stat: "ISO 14001"
    }
  ];

  const processSteps = [
    { step: "01", title: "Collection", description: "Secure hazardous waste collection from certified sources" },
    { step: "02", title: "Analysis", description: "Comprehensive waste characterization and classification" },
    { step: "03", title: "Treatment", description: "High-temperature incineration with emission controls" },
    { step: "04", title: "Monitoring", description: "Continuous environmental monitoring and reporting" }
  ];

  return (
    <section id="incineration" className="py-20 bg-navy-gradient relative overflow-hidden">
      {/* Modern Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-accent-yellow/10 rounded-full blur-3xl animate-gentle-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-red/10 rounded-full blur-3xl animate-gentle-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-bright-blue/10 rounded-full blur-3xl animate-gentle-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-pure-white/10 backdrop-blur-sm border border-light-gray/20 rounded-full px-6 py-2 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Thermometer className="w-5 h-5 text-accent-yellow" />
            <span className="text-pure-white font-montserrat font-medium">Hazardous Waste Incineration</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-montserrat font-bold text-pure-white mb-6">
            Advanced{' '}
            <span className="text-accent-red">
              Thermal Treatment
            </span>
          </h2>
          
          <p className="text-xl text-light-gray max-w-3xl mx-auto">
            State-of-the-art incineration facility designed to safely destroy hazardous waste 
            while generating clean energy and maintaining environmental compliance.
          </p>
        </motion.div>

        {/* Hero Image Section */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Placeholder */}
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-light-gray/20 to-slate-gray/20 rounded-3xl border border-light-gray/20 backdrop-blur-sm overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Flame className="w-16 h-16 text-accent-red mx-auto mb-4" />
                    <p className="text-light-gray font-montserrat">Incineration Facility Image</p>
                    <p className="text-sm text-slate-gray mt-2">High-resolution facility photo will be placed here</p>
                  </div>
                </div>
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-blue/50 to-transparent"></div>
              </div>
            </div>

            {/* Content */}
            <div>
              <h3 className="text-3xl md:text-4xl font-montserrat font-bold text-pure-white mb-6">
                RSPCB Authorized Facility
              </h3>
              <p className="text-light-gray text-lg mb-8 leading-relaxed">
                Our cutting-edge incineration facility operates under strict environmental guidelines, 
                ensuring safe disposal of hazardous waste while converting it into clean energy. 
                Advanced emission control systems guarantee zero harmful discharge.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-pure-white/10 backdrop-blur-sm rounded-xl p-4 border border-light-gray/20">
                  <div className="text-2xl font-bold text-accent-yellow font-montserrat mb-1">24/7</div>
                  <div className="text-light-gray text-sm">Operation</div>
                </div>
                <div className="bg-pure-white/10 backdrop-blur-sm rounded-xl p-4 border border-light-gray/20">
                  <div className="text-2xl font-bold text-accent-yellow font-montserrat mb-1">50T</div>
                  <div className="text-light-gray text-sm">Daily Capacity</div>
                </div>
              </div>

              <motion.button
                className="bg-red-gradient text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg flex items-center gap-3 hover:shadow-xl transition-all duration-300 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Facility Tour
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Glassmorphism Card */}
              <div className="relative bg-pure-white/10 backdrop-blur-md border border-light-gray/20 rounded-2xl p-6 h-full hover:border-accent-red/40 transition-all duration-300 group-hover:bg-pure-white/15 hover:shadow-lg">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-red/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="text-accent-red mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  
                  <div className="text-2xl font-bold text-accent-yellow font-montserrat mb-2">
                    {feature.stat}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-pure-white mb-3 font-montserrat">
                    {feature.title}
                  </h3>
                  
                  <p className="text-light-gray text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process Flow */}
        <motion.div
          className="bg-pure-white/10 backdrop-blur-md border border-light-gray/20 rounded-3xl p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-montserrat font-bold text-pure-white mb-4">
              Our Incineration Process
            </h3>
            <p className="text-light-gray text-lg">
              A systematic approach to hazardous waste treatment ensuring safety and compliance
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                className="text-center relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {/* Step Number */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-red-gradient rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-white font-bold text-lg font-montserrat">
                      {step.step}
                    </span>
                  </div>
                  
                  {/* Connector Line */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-accent-red/50 to-transparent"></div>
                  )}
                </div>

                <h4 className="text-xl font-semibold text-pure-white mb-3 font-montserrat">
                  {step.title}
                </h4>
                
                <p className="text-light-gray text-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="bg-yellow-gradient text-navy-blue px-8 py-4 rounded-full font-montserrat font-semibold text-lg flex items-center gap-2 mx-auto hover:shadow-xl transition-all duration-300"
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 20px 40px rgba(241, 196, 15, 0.4)" 
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Zap className="w-5 h-5" />
            Schedule Waste Pickup
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default IncinerationSection;