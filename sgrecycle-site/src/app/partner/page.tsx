'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function PartnersPage() {
  // Partner logos - add your partner images to /public/images/partners/ folder
  const partnerImages = [
    'partner-1.webp',
    'partner-2.webp', 
    'partner-3.webp',
    'partner-4.webp',
    'partner-5.webp',
    'partner-6.webp',
    'partner-7.webp',
    'partner-8.webp',
    'partner-9.webp',
    'partner-10.webp',
    'partner-11.webp',
    'partner-12.webp',
    'partner-13.webp',
    'partner-14.webp',
    'partner-15.webp',
    'partner-16.webp',
    'partner-17.webp'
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

      {/* Partners Gallery */}
      <motion.section 
        className="py-20 bg-gray-50"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {partnerImages.map((imageName, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 flex items-center justify-center min-h-[120px]"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
              >
                <div className="relative w-full h-16">
                  <Image
                    src={`/images/partners/${imageName}`}
                    alt={`Partner ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                    className="object-contain transition-all duration-300"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Become a Partner CTA */}
      <motion.section 
        className="py-20 bg-deep-blue text-white"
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
