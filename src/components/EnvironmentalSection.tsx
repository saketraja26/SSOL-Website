'use client';

import { motion } from 'framer-motion';
import { Leaf, RefreshCw, TreePine, Globe, BarChart3, Shield, ArrowRight, Droplets, Factory, Recycle } from 'lucide-react';

const EnvironmentalSection = () => {
  const processSteps = [
    {
      icon: <Droplets className="w-8 h-8" />,
      title: "Collection",
      description: "Used oil collection from industrial sources",
      step: "01"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Filtration",
      description: "Advanced filtration and contaminant removal",
      step: "02"
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: "Re-refining",
      description: "Molecular distillation and purification",
      step: "03"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Quality Control",
      description: "Testing and quality assurance",
      step: "04"
    },
    {
      icon: <Recycle className="w-8 h-8" />,
      title: "Reuse",
      description: "High-quality base oil for new products",
      step: "05"
    }
  ];

  const impactStats = [
    { number: "95%", label: "Oil Recovery Rate", description: "From used lubricants" },
    { number: "80%", label: "Energy Savings", description: "Vs. virgin oil production" },
    { number: "50,000+", label: "Tons Processed", description: "Annually" },
    { number: "Zero", label: "Waste to Landfill", description: "Complete circular process" }
  ];

  return (
    <section id="environment" className="py-20 bg-light-blue relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-40 h-40 border border-accent-red rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 border border-slate-gray rounded-full"></div>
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
            className="inline-flex items-center gap-2 bg-pure-white backdrop-blur-sm border border-pale-blue rounded-full px-6 py-2 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Leaf className="w-5 h-5 text-accent-red" />
            <span className="text-navy-blue font-montserrat font-medium">Environmental Impact</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-montserrat font-bold text-navy-blue mb-6">
            Circular{' '}
            <span className="text-accent-red">
              Economy
            </span>{' '}
            Solutions
          </h2>
          
          <p className="text-xl text-slate-gray max-w-3xl mx-auto">
            Our used oil re-refining process transforms waste into valuable resources, 
            creating a sustainable circular economy that benefits both industry and environment.
          </p>
        </motion.div>

        {/* Process Flow - Linear Design */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-pure-white/90 backdrop-blur-md border border-pale-blue rounded-3xl p-8 md:p-12">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-montserrat font-bold text-navy-blue mb-4">
                Our Re-refining Process
              </h3>
              <p className="text-slate-gray max-w-2xl mx-auto">
                A complete circular process that transforms used oil into high-quality base oil
              </p>
            </div>

            {/* Process Steps */}
            <div className="grid md:grid-cols-5 gap-6">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Step Card */}
                  <div className="bg-light-blue/80 backdrop-blur-sm border border-pale-blue rounded-2xl p-6 text-center hover:border-accent-red/50 transition-all duration-300 group hover:shadow-lg relative">
                    {/* Step Number */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-accent-red text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </div>
                    
                    {/* Icon */}
                    <div className="text-accent-red mb-4 flex justify-center group-hover:text-dark-red transition-colors duration-300 group-hover:scale-110 transform transition-transform duration-300">
                      {step.icon}
                    </div>
                    
                    {/* Content */}
                    <h4 className="text-navy-blue font-montserrat font-semibold text-lg mb-2">
                      {step.title}
                    </h4>
                    <p className="text-slate-gray text-sm">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow (except for last item) */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                      <ArrowRight className="w-6 h-6 text-accent-red" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Impact Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {impactStats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center bg-pure-white/90 backdrop-blur-md border border-pale-blue rounded-2xl p-6 hover:border-accent-red/40 transition-all duration-300 hover:shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="text-4xl md:text-5xl font-bold text-accent-red font-montserrat mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                viewport={{ once: true }}
              >
                {stat.number}
              </motion.div>
              <h4 className="text-navy-blue font-montserrat font-semibold mb-1">
                {stat.label}
              </h4>
              <p className="text-slate-gray text-sm">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <motion.div
          className="bg-pure-white/90 backdrop-blur-md border border-pale-blue rounded-3xl p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-montserrat font-bold text-navy-blue mb-6">
                Environmental Benefits
              </h3>
              
              <div className="space-y-4">
                {[
                  "Reduces dependency on virgin crude oil",
                  "Prevents soil and water contamination",
                  "Significantly lower carbon footprint",
                  "Conserves natural resources",
                  "Creates sustainable employment"
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-2 h-2 bg-accent-red rounded-full flex-shrink-0"></div>
                    <span className="text-slate-gray">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-accent-red/10 to-dark-red/10 rounded-2xl p-8 text-center">
                <TreePine className="w-16 h-16 text-accent-red mx-auto mb-4" />
                <h4 className="text-2xl font-montserrat font-bold text-navy-blue mb-2">
                  Carbon Neutral by 2030
                </h4>
                <p className="text-slate-gray">
                  Committed to achieving carbon neutrality through innovative 
                  waste management and renewable energy integration.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EnvironmentalSection;