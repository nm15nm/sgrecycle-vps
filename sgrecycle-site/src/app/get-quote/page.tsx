'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function GetQuotePage() {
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
              Get Your <span className="text-eco-green">Custom Quote</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Transform your space with smart recycling solutions. Tell us about your needs and we'll create a personalized proposal within 24 hours.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Quote Form */}
      <motion.section 
        className="py-20 bg-gray-50"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Form */}
            <motion.div 
              className="bg-white p-8 rounded-lg shadow-sm"
              variants={fadeInUp}
            >
              <h2 className="text-2xl font-bold text-deep-blue mb-6">
                Tell Us About Your Project
              </h2>
              
              <form className="space-y-6">
                {/* Contact Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent"
                      placeholder="Your last name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent"
                    placeholder="your.email@company.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent"
                    placeholder="+65 XXXX XXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company/Organization *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent"
                    placeholder="Your company name"
                  />
                </div>

                {/* Project Details */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Organization Type *
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent">
                    <option value="">Select organization type</option>
                    <option value="retail">Retail/Shopping Mall</option>
                    <option value="office">Office Building</option>
                    <option value="government">Government/Public Sector</option>
                    <option value="education">Educational Institution</option>
                    <option value="residential">Residential Complex</option>
                    <option value="hospitality">Hotel/Restaurant</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Machines Needed
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent">
                    <option value="">Select quantity</option>
                    <option value="1">1 machine</option>
                    <option value="2-5">2-5 machines</option>
                    <option value="6-10">6-10 machines</option>
                    <option value="11-25">11-25 machines</option>
                    <option value="25+">25+ machines</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Timeline
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent">
                    <option value="">Select timeline</option>
                    <option value="immediate">Within 1 month</option>
                    <option value="quarter">1-3 months</option>
                    <option value="half-year">3-6 months</option>
                    <option value="year">6-12 months</option>
                    <option value="planning">Just exploring options</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Installation Location(s)
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent"
                    placeholder="Describe where you'd like to install the machines (indoor/outdoor, specific areas, multiple locations, etc.)"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Requirements or Questions
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent"
                    placeholder="Tell us about any specific requirements, integration needs, or questions you have..."
                  ></textarea>
                </div>

                {/* Consent */}
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 text-eco-green border-gray-300 rounded focus:ring-eco-green"
                  />
                  <label className="text-sm text-gray-600">
                    I agree to receive communications from SG Recycle about this quote request and related sustainability solutions. 
                    I understand I can unsubscribe at any time.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-eco-green hover:bg-eco-green/90 text-white py-4 rounded-lg font-semibold transition-colors"
                >
                  Submit Quote Request
                </button>
              </form>
            </motion.div>

            {/* Benefits & Info */}
            <motion.div className="space-y-8" variants={fadeInUp}>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-deep-blue mb-4">
                  What Happens Next?
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-eco-green text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">1</div>
                    <div>
                      <p className="font-medium text-deep-blue">Initial Assessment</p>
                      <p className="text-gray-600 text-sm">We review your requirements within 4 hours</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-eco-green text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">2</div>
                    <div>
                      <p className="font-medium text-deep-blue">Site Analysis</p>
                      <p className="text-gray-600 text-sm">Virtual or on-site consultation as needed</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-eco-green text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">3</div>
                    <div>
                      <p className="font-medium text-deep-blue">Custom Proposal</p>
                      <p className="text-gray-600 text-sm">Detailed quote with ROI projections within 24 hours</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-eco-green text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">4</div>
                    <div>
                      <p className="font-medium text-deep-blue">Implementation Plan</p>
                      <p className="text-gray-600 text-sm">Timeline, support, and deployment strategy</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-sky-blue/5 to-eco-green/5 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-deep-blue mb-4">
                  Why Choose SG Recycle?
                </h3>
                <div className="space-y-3 text-gray-600">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-eco-green rounded-full"></div>
                    <span>78+ successful installations across Singapore</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-eco-green rounded-full"></div>
                    <span>24/7 monitoring and support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-eco-green rounded-full"></div>
                    <span>Flexible partnership models</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-eco-green rounded-full"></div>
                    <span>Proven ROI and sustainability impact</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-eco-green rounded-full"></div>
                    <span>Singapore-designed for local conditions</span>
                  </div>
                </div>
              </div>

              <div className="bg-deep-blue text-white p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">
                  Need Immediate Assistance?
                </h3>
                <p className="text-white/90 mb-4">
                  Our sustainability experts are ready to help with your project.
                </p>
                <div className="space-y-2">
                  <p className="flex items-center space-x-2">
                    <span>📞</span>
                    <span>+65 6XXX XXXX</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <span>✉️</span>
                    <span>quotes@sgrecycle.com</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <span>🕒</span>
                    <span>Mon-Fri, 9 AM - 6 PM SGT</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
