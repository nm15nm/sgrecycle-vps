'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function PartnersPage() {
  const partners = [
    // Technology Partners
    { name: 'Microsoft Azure', logo: '/images/partners/microsoft-azure.svg', description: 'Cloud infrastructure and AI services' },
    { name: 'AWS', logo: '/images/partners/aws.svg', description: 'Cloud computing platform' },
    { name: 'Google Cloud', logo: '/images/partners/google-cloud.svg', description: 'Machine learning and analytics' },
    { name: 'Siemens', logo: '/images/partners/siemens.svg', description: 'Industrial IoT solutions' },
    { name: 'Intel', logo: '/images/partners/intel.svg', description: 'Edge computing hardware' },
    { name: 'NVIDIA', logo: '/images/partners/nvidia.svg', description: 'AI and machine learning acceleration' },
    
    // Government & Public Sector
    { name: 'NEA Singapore', logo: '/images/partners/nea.svg', description: 'National Environment Agency' },
    { name: 'HDB', logo: '/images/partners/hdb.svg', description: 'Housing Development Board' },
    { name: 'PUB Singapore', logo: '/images/partners/pub.svg', description: 'Public Utilities Board' },
    { name: 'JTC Corporation', logo: '/images/partners/jtc.svg', description: 'Industrial development' },
    { name: 'Enterprise Singapore', logo: '/images/partners/enterprise-sg.svg', description: 'Business development agency' },
    { name: 'SPRING Singapore', logo: '/images/partners/spring.svg', description: 'Standards and innovation' },
    
    // Retail & Commercial
    { name: 'CapitaLand', logo: '/images/partners/capitaland.svg', description: 'Real estate and shopping malls' },
    { name: 'Mapletree', logo: '/images/partners/mapletree.svg', description: 'Commercial properties' },
    { name: 'City Developments', logo: '/images/partners/cdl.svg', description: 'Property development' },
    { name: 'NTUC FairPrice', logo: '/images/partners/fairprice.svg', description: 'Retail chain partnership' },
    { name: 'Cold Storage', logo: '/images/partners/cold-storage.svg', description: 'Supermarket chain' },
    { name: 'Giant', logo: '/images/partners/giant.svg', description: 'Hypermarket locations' },
    
    // International Partners
    { name: 'TOMRA', logo: '/images/partners/tomra.svg', description: 'Reverse vending technology' },
    { name: 'Veolia', logo: '/images/partners/veolia.svg', description: 'Environmental services' },
    { name: 'Suez', logo: '/images/partners/suez.svg', description: 'Waste management solutions' },
    { name: 'Coca-Cola', logo: '/images/partners/coca-cola.svg', description: 'Beverage industry partnership' },
    { name: 'Nestlé', logo: '/images/partners/nestle.svg', description: 'Packaging sustainability' },
    { name: 'Unilever', logo: '/images/partners/unilever.svg', description: 'Circular economy initiatives' }
  ];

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
              Our <span className="text-eco-green">Partners</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Working together with leading organizations worldwide to create a sustainable future through innovative waste management solutions.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Partners Grid */}
      <motion.section 
        className="py-20 bg-gray-50"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <h2 className="text-3xl lg:text-4xl font-bold text-deep-blue mb-6">
              Trusted Partners Worldwide
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We collaborate with leading organizations across technology, government, retail, and international markets to deliver innovative waste management solutions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center"
                variants={fadeInUp}
              >
                <div className="relative h-16 mb-4 flex items-center justify-center">
                  <div className="w-32 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    {/* Placeholder for partner logo */}
                    <span className="text-gray-400 text-xs font-medium">{partner.name}</span>
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-deep-blue mb-2">
                  {partner.name}
                </h3>
                <p className="text-gray-600 text-xs">
                  {partner.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Become a Partner CTA */}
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
              Become Our Partner
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Join our growing network of partners who are shaping the future of sustainable waste management. 
              Let's create impact together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/get-quote"
                className="bg-white text-eco-green hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors text-center"
              >
                Start Partnership Discussion
              </a>
              <a 
                href="/case-studies"
                className="border-2 border-white text-white hover:bg-white hover:text-eco-green px-8 py-4 rounded-lg font-semibold transition-colors text-center"
              >
                View Success Stories
              </a>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
