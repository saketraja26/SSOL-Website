'use client';

import { motion } from 'framer-motion';
import { Cog, Droplets, Scissors, Wrench, ArrowRight, Star } from 'lucide-react';

const ProductGrid = () => {
  const products = [
    {
      icon: <Droplets className="w-12 h-12" />,
      title: "Hydraulic Oils",
      description: "Premium hydraulic fluids for industrial machinery and heavy equipment applications",
      features: ["High viscosity index", "Excellent thermal stability", "Anti-wear protection", "Extended service life"],
      rating: 4.9,
      applications: "Heavy Machinery"
    },
    {
      icon: <Cog className="w-12 h-12" />,
      title: "Gear Oils",
      description: "Specialized lubricants for gear systems in automotive and industrial applications",
      features: ["Superior load carrying", "Corrosion protection", "Temperature resistance", "Noise reduction"],
      rating: 4.8,
      applications: "Automotive & Industrial"
    },
    {
      icon: <Scissors className="w-12 h-12" />,
      title: "Cutting Oils",
      description: "High-performance metalworking fluids for machining and cutting operations",
      features: ["Enhanced tool life", "Superior finish quality", "Cooling efficiency", "Biodegradable options"],
      rating: 4.9,
      applications: "Metalworking"
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: "Industrial Lubricants",
      description: "Comprehensive range of specialty lubricants for diverse industrial needs",
      features: ["Multi-purpose applications", "Energy efficient", "Environmental compliance", "Custom formulations"],
      rating: 4.7,
      applications: "Multi-Industry"
    }
  ];

  return (
    <section id="products" className="py-20 bg-light-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <Droplets className="w-5 h-5 text-accent-red" />
            <span className="text-navy-blue font-montserrat font-medium">Industrial Lubricants</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-montserrat font-bold text-navy-blue mb-6">
            Premium{' '}
            <span className="text-accent-red">
              Lubricant Solutions
            </span>
          </h2>
          
          <p className="text-xl text-slate-gray max-w-3xl mx-auto">
            Engineered for excellence, our industrial lubricants deliver superior performance, 
            extended equipment life, and environmental responsibility.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {products.map((product, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Card Container */}
              <div className="relative bg-pure-white/90 backdrop-blur-md border border-pale-blue rounded-3xl overflow-hidden h-full hover:border-accent-red/40 transition-all duration-300 group-hover:shadow-xl hover:shadow-accent-red/10">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-red/5 to-bright-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Product Image Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-light-blue to-pale-blue overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-accent-red group-hover:text-navy-blue transition-colors duration-300 group-hover:scale-110 transform transition-transform duration-300 mb-2">
                        {product.icon}
                      </div>
                      <div className="text-xs text-slate-gray font-montserrat">Product Image</div>
                    </div>
                  </div>
                  
                  {/* Decorative Pattern */}
                  <svg 
                    className="absolute inset-0 w-full h-full opacity-10" 
                    viewBox="0 0 300 200"
                  >
                    <motion.path
                      d="M50 100 Q150 50 250 100 Q150 150 50 100"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      className="text-accent-red"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 2, delay: index * 0.2 }}
                      viewport={{ once: true }}
                    />
                  </svg>

                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 bg-pure-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                    <Star className="w-3 h-3 text-accent-yellow fill-current" />
                    <span className="text-xs font-semibold text-navy-blue">{product.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-6">
                  {/* Application Badge */}
                  <div className="inline-block bg-light-blue rounded-full px-3 py-1 text-xs font-medium text-navy-blue mb-3">
                    {product.applications}
                  </div>

                  <h3 className="text-xl font-semibold text-navy-blue mb-3 font-montserrat group-hover:text-accent-red transition-colors duration-300">
                    {product.title}
                  </h3>
                  
                  <p className="text-slate-gray text-sm mb-4 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        className="flex items-center text-sm text-slate-gray"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 + featureIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-1.5 h-1.5 bg-accent-red rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <motion.button
                    className="w-full bg-navy-blue/10 border border-navy-blue/20 text-navy-blue py-3 px-4 rounded-xl font-montserrat font-medium text-sm hover:bg-navy-blue hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Product Showcase */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-navy-gradient rounded-3xl p-8 md:p-12 overflow-hidden relative">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-yellow/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-bright-blue/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <div className="inline-block bg-accent-yellow text-navy-blue rounded-full px-4 py-2 text-sm font-semibold mb-6">
                  Featured Product
                </div>
                <h3 className="text-3xl md:text-4xl font-montserrat font-bold text-pure-white mb-6">
                  Premium Hydraulic Oil Series
                </h3>
                <p className="text-light-gray text-lg mb-8 leading-relaxed">
                  Our flagship hydraulic oil series delivers unmatched performance in extreme conditions. 
                  Engineered with advanced additives for maximum equipment protection and efficiency.
                </p>
                
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-pure-white/10 backdrop-blur-sm rounded-xl p-4 border border-light-gray/20">
                    <div className="text-2xl font-bold text-accent-yellow font-montserrat mb-1">ISO 46</div>
                    <div className="text-light-gray text-sm">Viscosity Grade</div>
                  </div>
                  <div className="bg-pure-white/10 backdrop-blur-sm rounded-xl p-4 border border-light-gray/20">
                    <div className="text-2xl font-bold text-accent-yellow font-montserrat mb-1">-40°C</div>
                    <div className="text-light-gray text-sm">Pour Point</div>
                  </div>
                </div>

                <motion.button
                  className="bg-yellow-gradient text-navy-blue px-8 py-4 rounded-full font-montserrat font-semibold text-lg flex items-center gap-3 hover:shadow-xl transition-all duration-300 group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Download Datasheet
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>

              {/* Image Placeholder */}
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-light-gray/20 to-slate-gray/20 rounded-3xl border border-light-gray/20 backdrop-blur-sm overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Droplets className="w-20 h-20 text-accent-yellow mx-auto mb-4" />
                      <p className="text-light-gray font-montserrat text-lg">Featured Product</p>
                      <p className="text-sm text-slate-gray mt-2">High-resolution product image</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-pure-white/90 backdrop-blur-md border border-pale-blue rounded-3xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-montserrat font-bold text-navy-blue mb-4">
              Need Custom Lubricant Solutions?
            </h3>
            <p className="text-slate-gray mb-6 text-lg">
              Our technical team can formulate specialized lubricants tailored to your specific industrial requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-red-gradient text-white px-8 py-4 rounded-full font-montserrat font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ 
                  scale: 1.02, 
                  boxShadow: "0 20px 40px rgba(196, 22, 28, 0.4)" 
                }}
                whileTap={{ scale: 0.98 }}
              >
                Request Custom Quote
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                className="border-2 border-navy-blue text-navy-blue px-8 py-4 rounded-full font-montserrat font-semibold hover:bg-navy-blue hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View All Products
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;