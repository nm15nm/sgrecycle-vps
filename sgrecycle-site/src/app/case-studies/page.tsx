'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <motion.section
        className="py-20 lg:py-32 bg-deep-blue text-white"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            variants={fadeInUp}
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Real Impact, <span className="text-eco-green">Real Results</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Discover how our smart recycling solutions are transforming waste management across Singapore's communities and businesses.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Case Study 1 - PAP Town Councils */}
      <motion.section 
        className="py-20 bg-gray-50"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeInUp}>
              <div className="bg-eco-green/10 text-eco-green px-4 py-2 rounded-full inline-block mb-6">
                Government Partnership
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-deep-blue mb-6">
                PAP Town Councils Implementation
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Since 2021, we've partnered with People's Action Party (PAP) Town Councils across Singapore 
                to deploy 78+ RVM S88 machines in HDB estates and community centers, making recycling 
                accessible to thousands of residents.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">78+ Machines Deployed</p>
                    <p className="text-gray-600">Across multiple town councils and community centers</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">High Community Adoption</p>
                    <p className="text-gray-600">Strong resident engagement and positive feedback</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">Ongoing Partnership</p>
                    <p className="text-gray-600">Continuous expansion and service optimization since 2021</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border-l-4 border-eco-green">
                <p className="text-gray-700 italic">
                  "The RVM S88 machines have significantly improved recycling participation in our estates. 
                  Residents appreciate the convenience and immediate rewards, and we've seen a measurable 
                  increase in proper waste segregation."
                </p>
                <p className="font-semibold text-deep-blue mt-3">— PAP Town Council Representative</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="relative h-96 lg:h-[500px] bg-gradient-to-br from-sky-blue/10 to-eco-green/10 rounded-lg flex items-center justify-center"
              variants={fadeInUp}
            >
              <div className="text-center">
                <div className="text-6xl mb-4">🏢</div>
                <p className="text-deep-blue font-semibold">PAP Town Councils</p>
                <p className="text-gray-600">Community Recycling Initiative</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Case Study 2 - 800 Super */}
      <motion.section 
        className="py-20 bg-white"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="relative h-96 lg:h-[500px] bg-gradient-to-br from-eco-green/10 to-sky-blue/10 rounded-lg flex items-center justify-center order-2 lg:order-1"
              variants={fadeInUp}
            >
              <div className="text-center">
                <div className="text-6xl mb-4">🛒</div>
                <p className="text-deep-blue font-semibold">800 Super</p>
                <p className="text-gray-600">Retail Chain Innovation</p>
              </div>
            </motion.div>

            <motion.div className="order-1 lg:order-2" variants={fadeInUp}>
              <div className="bg-eco-green/10 text-eco-green px-4 py-2 rounded-full inline-block mb-6">
                Retail Innovation
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-deep-blue mb-6">
                800 Super Benchmark Project
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                In 2025, 800 Super launched their sustainability benchmark initiative, deploying RVM S88 
                machines across 51 retail locations island-wide. This project demonstrates how retail 
                chains can integrate circular economy principles into their operations.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">51 Store Locations</p>
                    <p className="text-gray-600">Island-wide coverage across Singapore</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">Customer Loyalty Integration</p>
                    <p className="text-gray-600">Recycling rewards linked to store loyalty programs</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">Sustainability Leadership</p>
                    <p className="text-gray-600">Setting new standards for retail environmental responsibility</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-eco-green">
                <p className="text-gray-700 italic">
                  "Integrating RVM S88 machines into our stores has strengthened our commitment to 
                  sustainability while providing genuine value to our customers. It's a win-win for 
                  business and the environment."
                </p>
                <p className="font-semibold text-deep-blue mt-3">— 800 Super Sustainability Team</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section 
        className="py-20 bg-eco-green text-white"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4">
          <motion.div className="text-center" variants={fadeInUp}>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Create Your Success Story?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Join leading organizations across Singapore in building a more sustainable future. 
              Let's discuss how our smart recycling solutions can transform your operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/get-quote"
                className="bg-white text-eco-green hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors text-center"
              >
                Start Your Project
              </a>
              <a 
                href="/case-studies"
                className="border-2 border-white text-white hover:bg-white hover:text-eco-green px-8 py-4 rounded-lg font-semibold transition-colors text-center"
              >
                View More Case Studies
              </a>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
