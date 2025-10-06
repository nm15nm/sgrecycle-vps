'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function PrivacyTermsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <motion.section
        className="bg-gradient-to-br from-deep-blue to-deep-blue/90 text-white py-20"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center max-w-4xl mx-auto" variants={fadeInUp}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-eco-green">Privacy Policy</span> <span className="text-white">&</span> <span className="text-eco-green">Terms</span>
            </h1>
            <p className="text-xl text-sky-blue/90 max-w-3xl mx-auto">
              Your privacy matters to us. Learn how we protect and handle your personal information.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Content Section */}
      <motion.section
        className="py-16 lg:py-24"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="max-w-4xl mx-auto" variants={fadeInUp}>
            <div className="prose prose-lg prose-gray max-w-none">
              <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
                <h2 className="text-2xl font-semibold text-deep-blue mb-6">
                  Privacy Policy & Terms
                </h2>
                
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    We respect your privacy and are committed to protecting your personal data in compliance with applicable laws, including Singapore's Personal Data Protection Act (PDPA). Any information you provide through our website, advertising channels, or WhatsApp enquiries is collected solely to deliver our services, process bookings, and communicate with you.
                  </p>
                  
                  <p>
                    We do not sell, rent, or disclose your personal information to third parties. Data is retained only as long as necessary for business and legal purposes, after which it is securely deleted.
                  </p>
                  
                  <p>
                    By using our services, you consent to the collection and use of your information as outlined in this policy.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    <strong>Last updated:</strong> {new Date().toLocaleDateString('en-SG', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              </div>


            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}