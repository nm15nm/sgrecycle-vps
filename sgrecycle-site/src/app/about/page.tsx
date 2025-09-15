'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function AboutPage() {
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
              About <span className="text-eco-green">SG Recycle</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Transforming waste management into a smarter, data-driven system that empowers cities, businesses, and communities to build a more sustainable future.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Mission & Vision Section */}
      <motion.section
        className="py-16 bg-white"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              className="bg-gradient-to-br from-eco-green/10 to-sky-blue/10 p-8 rounded-2xl"
              variants={fadeInUp}
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-eco-green rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-deep-blue">Our Mission</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To harness smart technology and data-driven insights to redefine waste and recycling management, driving efficiency, sustainability, and smarter cities worldwide.
              </p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-deep-blue/10 to-sky-blue/10 p-8 rounded-2xl"
              variants={fadeInUp}
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-deep-blue rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-deep-blue">Our Vision</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To be the global leader in intelligent waste management, where smart infrastructure and real-time data empower cities and organizations to achieve cleaner, more sustainable, and resource-efficient futures.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Brand Story Section */}
      <motion.section
        className="py-16"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.div className="max-w-4xl mx-auto" variants={fadeInUp}>
            <h2 className="text-3xl font-bold text-deep-blue mb-8 text-center">
              Our Story
            </h2>
            <div className="prose prose-lg mx-auto text-gray-700">
              <p className="leading-relaxed mb-6">
                Headquartered in Singapore, SG Recycle was founded with a bold idea: to transform waste management into a smarter, data-driven system that empowers cities, businesses, and communities to build a more sustainable future.
              </p>
              <p className="leading-relaxed mb-6">
                We saw a challenge — traditional waste collection and recycling often meant inefficiency, overflowing bins, and missed opportunities to recover valuable resources. From this challenge came our mission: to rethink waste infrastructure through intelligent technology.
              </p>
              <p className="leading-relaxed mb-6">
                Today, SG Recycle combines artificial intelligence, IoT-enabled smart bins, and real-time data analytics to modernize waste and recycling management. Our solutions are already powering cities and organizations across Europe, Asia, and the Middle East, making waste systems more efficient, cost-effective, and environmentally responsible.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Founder Section */}
      <motion.section
        className="py-16 bg-white"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto"
            variants={fadeInUp}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-deep-blue mb-6">
                  Our Founder – Mervin Ng
                </h2>
                <div className="prose prose-lg text-gray-700">
                  <p className="leading-relaxed mb-6">
                    SG Recycle was founded by Mervin Ng, an entrepreneur driven by a passion for innovation and sustainability. Mervin recognized early on that waste management was one of the most overlooked but essential parts of modern urban life — and that it was ripe for disruption.
                  </p>
                  <p className="leading-relaxed mb-6">
                    With a background in building technology-driven ventures, Mervin envisioned a solution that would blend artificial intelligence, IoT, and data analytics to make waste management smarter, leaner, and more impactful.
                  </p>
                  <p className="leading-relaxed">
                    Under his leadership, SG Recycle has grown from a Singapore-based startup into a global player, deploying smart waste solutions in countries such as France, Italy, Greece, Turkey, Japan, Korea, Poland, and Saudi Arabia.
                  </p>
                </div>
              </div>
              
              <div className="text-center">
                <div className="w-64 h-64 bg-gradient-to-br from-deep-blue to-sky-blue rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-white text-6xl font-bold">MN</span>
                </div>
                <h3 className="text-xl font-bold text-deep-blue mb-2">Mervin Ng</h3>
                <p className="text-eco-green font-semibold mb-4">Founder & CEO</p>
                <div className="flex justify-center space-x-2 text-sm text-gray-600">
                  <span className="px-3 py-1 bg-gray-100 rounded-full">Innovation</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-full">Sustainability</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-full">Technology</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Core Values Section - TEMPORARILY DISABLED
      <motion.section
        className="py-16 bg-white"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl font-bold text-deep-blue mb-12 text-center"
            variants={fadeInUp}
          >
            Our Core Values - REMOVED
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto"
            variants={staggerContainer}
          >
            {[
              {
                title: 'Innovative',
                description: 'Smart systems and forward-thinking solutions',
                icon: '🚀',
                color: 'sky-blue',
              },
              {
                title: 'Empowering',
                description: 'Encouraging people and organizations to act',
                icon: '💪',
                color: 'eco-green',
              },
              {
                title: 'Responsible',
                description: 'Committed to sustainability and the environment',
                icon: '🌱',
                color: 'eco-green',
              },
              {
                title: 'Optimistic',
                description: 'Focused on positive change and possibilities',
                icon: '☀️',
                color: 'sky-blue',
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-lg transition-all duration-300"
                variants={fadeInUp}
                custom={index}
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-deep-blue mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
      */}

      {/* Team Section - TEMPORARILY DISABLED
      <motion.section
        className="py-16"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl font-bold text-deep-blue mb-12 text-center"
            variants={fadeInUp}
          >
            Leadership Team - REMOVED
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            variants={staggerContainer}
          >
            {[
              {
                name: 'Dr. Sarah Chen',
                role: 'Chief Technology Officer',
                bio: 'Leading our innovation in sustainable recycling technology',
                image: '/images/team/sarah-chen.jpg',
              },
              {
                name: 'Michael Tan',
                role: 'CEO & Founder',
                bio: 'Visionary leader driving Singapore\'s recycling revolution',
                image: '/images/team/michael-tan.jpg',
              },
              {
                name: 'Jennifer Wong',
                role: 'Head of Partnerships',
                bio: 'Building strategic alliances for sustainable growth',
                image: '/images/team/jennifer-wong.jpg',
              },
            ].map((member, index) => (
              <motion.div
                key={member.name}
                className="text-center"
                variants={fadeInUp}
                custom={index}
              >
                <div className="w-32 h-32 bg-gradient-to-br from-eco-green/20 to-sky-blue/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl text-deep-blue font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-deep-blue mb-2">
                  {member.name}
                </h3>
                <p className="text-eco-green font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
      */}

      {/* CTA Section */}
      <motion.section
        className="py-16 bg-eco-green text-white"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div className="max-w-2xl mx-auto" variants={fadeInUp}>
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready to make recycling effortless at your site?
            </h2>
            <p className="text-white/90 mb-8 leading-relaxed">
              Contact us to deploy a machine or program that makes recycling convenient, rewarding, and reliable for your community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/get-quote"
                className="bg-white text-eco-green px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg text-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Us Today
              </motion.a>
              <motion.a
                href="/case-studies"
                className="border-2 border-white text-white hover:bg-white hover:text-eco-green px-8 py-4 rounded-lg font-semibold transition-colors duration-200 text-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Success Stories
              </motion.a>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
