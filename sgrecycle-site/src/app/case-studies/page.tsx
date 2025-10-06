'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function CaseStudiesPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imageErrors, setImageErrors] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const handleImageError = (index: number) => {
    setImageErrors(prev => {
      const newErrors = [...prev];
      newErrors[index] = true;
      return newErrors;
    });
  };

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

      {/* Case Study 1 - Smart Paper Recycling Initiative */}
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
                Smart Technology
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-deep-blue mb-6">
                Smart Paper Recycling Initiative
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                SG Recycle launched a pioneering paper recycling program across Singapore, deploying automated, 
                cash-for-paper machines at accessible locations like HDB estates and town centers. These devices 
                accept clean paper, magazines, packaging, and flattened cartons, providing instant rewards and 
                helping cultivate sustainable habits.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">Smart Collection System</p>
                    <p className="text-gray-600">QR code activation with AI-powered weighing sensors for accurate measurement</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">Rewarding Experience</p>
                    <p className="text-gray-600">3 cents per kg with PayNow/PayLah! cashout at S$10 minimum threshold</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">Community Impact</p>
                    <p className="text-gray-600">1 tonne processed monthly per machine, saving 17 trees per month</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border-l-4 border-eco-green mb-6">
                <h4 className="font-semibold text-deep-blue mb-3">Environmental Impact</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-eco-green">1 tonne</div>
                    <div className="text-gray-600">Paper processed monthly</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-eco-green">17 trees</div>
                    <div className="text-gray-600">Saved per machine monthly</div>
                  </div>
                </div>
              </div>

              <div className="bg-deep-blue/5 p-6 rounded-lg border-l-4 border-deep-blue">
                <h4 className="font-semibold text-deep-blue mb-2">Alignment with National Goals</h4>
                <p className="text-gray-700 text-sm">
                  Supporting Singapore's target of 70% recycling rate by 2030 through scalable infrastructure 
                  and public-private collaboration under initiatives like Action for Green Towns program.
                </p>
              </div>

              <div className="mt-6">
                <button 
                  onClick={() => {
                    const details = document.getElementById('case-study-details-1');
                    if (details) {
                      details.style.display = details.style.display === 'none' ? 'block' : 'none';
                    }
                  }}
                  className="bg-eco-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-eco-green/90 transition-colors duration-200"
                >
                  Read Full Case Study
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden"
              variants={fadeInUp}
            >
              {/* Image Slider */}
              <div className="relative w-full h-full">
                <div 
                  className="flex transition-transform duration-500 ease-in-out h-full"
                  style={{
                    transform: `translateX(-${currentSlide * 100}%)`
                  }}
                >
                  {/* Image 1 */}
                  <div className="w-full h-full flex-shrink-0 relative bg-gradient-to-br from-sky-blue/10 to-eco-green/10">
                    {!imageErrors[0] ? (
                      <Image
                        src="/images/case-studies/smart-paper-1.webp"
                        alt="Smart Paper Recycling Machine"
                        fill
                        className="object-cover"
                        onError={() => handleImageError(0)}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-sky-blue/10 to-eco-green/10 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-6xl mb-4">🏭</div>
                          <p className="text-deep-blue font-semibold">RVM Machine</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Image 2 */}
                  <div className="w-full h-full flex-shrink-0 relative bg-gradient-to-br from-eco-green/10 to-sky-blue/10">
                    {!imageErrors[1] ? (
                      <Image
                        src="/images/case-studies/smart-paper-2.webp"
                        alt="Mobile App QR Code Scanning"
                        fill
                        className="object-cover"
                        onError={() => handleImageError(1)}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-eco-green/10 to-sky-blue/10 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-6xl mb-4">📱</div>
                          <p className="text-deep-blue font-semibold">Mobile App</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Image 3 */}
                  <div className="w-full h-full flex-shrink-0 relative bg-gradient-to-br from-deep-blue/10 to-eco-green/10">
                    {!imageErrors[2] ? (
                      <Image
                        src="/images/case-studies/smart-paper-3.webp"
                        alt="Community Using Smart Recycling"
                        fill
                        className="object-cover"
                        onError={() => handleImageError(2)}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/10 to-eco-green/10 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-6xl mb-4">👥</div>
                          <p className="text-deep-blue font-semibold">Community Impact</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Dots Indicator */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {[0, 1, 2].map((index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                        currentSlide === index ? 'bg-eco-green' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>

                {/* Overlay Text */}
                <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-black/30 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-white font-semibold text-lg">Smart Paper Recycling</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Expandable Details - Below Grid */}
          <div 
            id="case-study-details-1" 
            style={{ display: 'none' }}
            className="mt-12 space-y-8 animate-fadeIn"
          >
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* How It Works */}
                <div className="bg-white p-8 rounded-lg border">
                  <h4 className="text-2xl font-semibold text-deep-blue mb-6">How It Works</h4>
                  
                  <div className="space-y-6">
                    <div className="border-l-4 border-eco-green pl-6">
                      <h5 className="font-semibold text-deep-blue mb-3">Smart Collection</h5>
                      <p className="text-gray-700 leading-relaxed">
                        Users download the SG Recycle app, create an account, and bring in clean paper items for deposit into the machine. 
                        The app syncs with the machine via QR code scan and activates weighing sensors to calculate deposit weight.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-eco-green pl-6">
                      <h5 className="font-semibold text-deep-blue mb-3">Reward System</h5>
                      <p className="text-gray-700 leading-relaxed">
                        Participants earn reward points—typically around 3 cents per kilogram of paper—which accumulate in their digital account 
                        and can be redeemed for cash transfers (e.g., PayNow or PayLah!) once a minimum threshold (e.g., S$10) is reached.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-eco-green pl-6">
                      <h5 className="font-semibold text-deep-blue mb-3">User Convenience</h5>
                      <p className="text-gray-700 leading-relaxed">
                        Machines are strategically located in high-traffic residential and heartland areas. The mobile app allows users 
                        to find nearby machines and monitor availability before heading out.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-eco-green pl-6">
                      <h5 className="font-semibold text-deep-blue mb-3">Awareness & Community Building</h5>
                      <p className="text-gray-700 leading-relaxed">
                        SG Recycle works closely with town councils (e.g., under the Action for Green Towns program), educational outreach 
                        initiatives, and social media campaigns to raise awareness and drive adoption.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Impact & Benefits */}
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h4 className="text-2xl font-semibold text-deep-blue mb-6">Comprehensive Impact</h4>
                  
                  <div className="space-y-6">
                    <div>
                      <h5 className="font-semibold text-eco-green mb-4">User & Community Engagement</h5>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>Convenience drives participation through rewarding experience and easy access</span>
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>Parents and children benefit from positive reinforcement—recycling becomes fun</span>
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>App integration encourages repeat usage and habit formation</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-semibold text-eco-green mb-4">Operational Efficiency</h5>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>Data insights help optimize collection logistics and equipment deployment</span>
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>Automated handling reduces manpower and transport needs</span>
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>Self-service setup makes operations more cost-effective</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className="mt-8 bg-deep-blue/5 p-8 rounded-lg border-l-4 border-deep-blue">
                <h4 className="text-xl font-semibold text-deep-blue mb-4">Project Summary</h4>
                <p className="text-gray-700 leading-relaxed mb-6">
                  SG Recycle's smart paper recycling initiative transforms paper waste management through smart automation, 
                  behavioral incentives, operational intelligence, and environmental stewardship. Together, these elements 
                  reinforce SG Recycle's vision of reinventing sustainable waste management through intelligent, user-friendly, 
                  and community-empowering solutions.
                </p>
                
                {/* Media Coverage */}
                <div className="border-t border-gray-200 pt-6">
                  <h5 className="text-lg font-semibold text-deep-blue mb-3">Media Coverage</h5>
                  <div className="bg-white p-4 rounded-lg border border-gray-100">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-eco-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-eco-green" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h6 className="font-semibold text-deep-blue mb-2">
                          Featured in Mothership.sg
                        </h6>
                        <p className="text-gray-600 text-sm mb-3">
                          "Cash-for-paper recycling machine" - Learn more about our innovative approach to paper recycling and community engagement.
                        </p>
                        <a
                          href="https://mothership.sg/2021/12/cash-for-paper-recycling-machine/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-eco-green hover:text-eco-green/80 font-medium text-sm transition-colors duration-200"
                        >
                          Read Full Article
                          <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Case Study 2 - 800 Super Source-Segregated Recycling */}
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
              className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden order-2 lg:order-1"
              variants={fadeInUp}
            >
              {/* Image Slider 2 */}
              <div className="relative w-full h-full">
                <div 
                  className="flex transition-transform duration-500 ease-in-out h-full"
                  style={{
                    transform: `translateX(-${((currentSlide + 1) % 3) * 100}%)`
                  }}
                >
                  {/* Image 1 */}
                  <div className="w-full h-full flex-shrink-0 relative bg-gradient-to-br from-eco-green/10 to-sky-blue/10">
                    {!imageErrors[0] ? (
                      <Image
                        src="/images/case-studies/800-super-1.webp"
                        alt="800 Super Smart Recycling Box"
                        fill
                        className="object-cover"
                        onError={() => handleImageError(0)}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-eco-green/10 to-sky-blue/10 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-6xl mb-4">🗂️</div>
                          <p className="text-deep-blue font-semibold">Smart Recycling Box</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Image 2 */}
                  <div className="w-full h-full flex-shrink-0 relative bg-gradient-to-br from-sky-blue/10 to-deep-blue/10">
                    {!imageErrors[1] ? (
                      <Image
                        src="/images/case-studies/800-super-2.webp"
                        alt="Source Segregation Compartments"
                        fill
                        className="object-cover"
                        onError={() => handleImageError(1)}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-sky-blue/10 to-deep-blue/10 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-6xl mb-4">♻️</div>
                          <p className="text-deep-blue font-semibold">Material Segregation</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Image 3 */}
                  <div className="w-full h-full flex-shrink-0 relative bg-gradient-to-br from-deep-blue/10 to-eco-green/10">
                    {!imageErrors[2] ? (
                      <Image
                        src="/images/case-studies/800-super-3.webp"
                        alt="Community Using 800 Super Recycling"
                        fill
                        className="object-cover"
                        onError={() => handleImageError(2)}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/10 to-eco-green/10 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-6xl mb-4">🏘️</div>
                          <p className="text-deep-blue font-semibold">Community Deployment</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Dots Indicator */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {[0, 1, 2].map((index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                        ((currentSlide + 1) % 3) === index ? 'bg-eco-green' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>

                {/* Overlay Text */}
                <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-black/30 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-white font-semibold text-lg">800 Super Smart Recycling</p>
                </div>
              </div>
            </motion.div>

            <motion.div className="order-1 lg:order-2" variants={fadeInUp}>
              <div className="bg-eco-green/10 text-eco-green px-4 py-2 rounded-full inline-block mb-6">
                Source Segregation
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-deep-blue mb-6">
                800 Super's Smart Recycling Rollout
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                In mid-2025, 800 Super deployed smart recycling boxes across 51 new locations—37 at void decks 
                around Ang Mo Kio GRC and 14 more in Serangoon North, Potong Pasir, and Braddell Heights. 
                SG Recycle's AI-driven smart waste infrastructure powers the bins, elevating both environmental 
                outcomes and system efficiency.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">Dramatic Contamination Reduction</p>
                    <p className="text-gray-600">From 40% to just 5% contamination in pilot deployments</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">Material-Specific Compartments</p>
                    <p className="text-gray-600">Separate slots for paper, plastic, metal, glass, and clothing</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">Mobile Number Access</p>
                    <p className="text-gray-600">Streamlined interface replacing QR codes for easier adoption</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border-l-4 border-eco-green mb-6">
                <h4 className="font-semibold text-deep-blue mb-3">Remarkable Results</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-eco-green">95%</div>
                    <div className="text-gray-600">Materials retrievable for recycling</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-eco-green">51</div>
                    <div className="text-gray-600">Locations deployed</div>
                  </div>
                </div>
              </div>

              <div className="bg-deep-blue/5 p-6 rounded-lg border-l-4 border-deep-blue">
                <h4 className="font-semibold text-deep-blue mb-2">Supporting National Goals</h4>
                <p className="text-gray-700 text-sm">
                  Aligning with Singapore's Green Plan and Zero Waste Masterplan by boosting recycling rates, 
                  reducing landfill reliance, and supporting circular economy principles through traceable accountability.
                </p>
              </div>

              <div className="mt-6">
                <button 
                  onClick={() => {
                    const details = document.getElementById('case-study-details-2');
                    if (details) {
                      details.style.display = details.style.display === 'none' ? 'block' : 'none';
                    }
                  }}
                  className="bg-eco-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-eco-green/90 transition-colors duration-200"
                >
                  Read Full Case Study
                </button>
              </div>
            </motion.div>
          </div>

          {/* Expandable Details - Below Grid */}
          <div 
            id="case-study-details-2" 
            style={{ display: 'none' }}
            className="mt-12 space-y-8 animate-fadeIn"
          >
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* The Challenge & Solution */}
                <div className="bg-white p-8 rounded-lg border">
                  <h4 className="text-2xl font-semibold text-deep-blue mb-6">The Challenge & Solution</h4>
                  
                  <div className="space-y-6">
                    <div className="border-l-4 border-red-400 pl-6">
                      <h5 className="font-semibold text-red-600 mb-3">The Challenge</h5>
                      <p className="text-gray-700 leading-relaxed">
                        Singapore's domestic recycling rate hovers around 11%, well below aspirations, largely due to 
                        contamination—roughly 40% of recyclables are unfit for processing. Traditional blue-bin schemes 
                        lack precision, undermining efforts to close the recycling loop.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-eco-green pl-6">
                      <h5 className="font-semibold text-deep-blue mb-3">Intuitive Access</h5>
                      <p className="text-gray-700 leading-relaxed">
                        Boxes previously required QR-coded scans; the new interface is streamlined—users now unlock 
                        compartments simply by entering their mobile number, reducing friction and boosting adoption.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-eco-green pl-6">
                      <h5 className="font-semibold text-deep-blue mb-3">Rewards System</h5>
                      <p className="text-gray-700 leading-relaxed">
                        Integrated scales and mobile app connectivity enable point-earning per weight, redeemable for 
                        FairPrice vouchers—a behavior-driving incentive.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-eco-green pl-6">
                      <h5 className="font-semibold text-deep-blue mb-3">Scalability & Reliability</h5>
                      <p className="text-gray-700 leading-relaxed">
                        Following a successful pilot, new improved boxes rectify earlier technical glitches—achieving 
                        more stable operation across 51 new sites.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Operational Benefits */}
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h4 className="text-2xl font-semibold text-deep-blue mb-6">Operational & Strategic Benefits</h4>
                  
                  <div className="space-y-6">
                    <div>
                      <h5 className="font-semibold text-eco-green mb-4">For Singapore's Recycling Goals</h5>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>Sharply reduced contamination supports higher throughput to recyclers</span>
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>Data-rich operations align with circular economy and Zero Waste mandates</span>
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>Bolsters Extended Producer Responsibility (EPR) frameworks</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-semibold text-eco-green mb-4">For 800 Super's Efficiency</h5>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>Intelligible bin usage data allows for responsive pickup scheduling</span>
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>Minimizes waste overflow and unnecessary trips</span>
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>Delivers marked increase in productivity and service reliability</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className="mt-8 bg-deep-blue/5 p-8 rounded-lg border-l-4 border-deep-blue">
                <h4 className="text-xl font-semibold text-deep-blue mb-4">Project Summary</h4>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Through SG Recycle's technology, the smart recycling rollout by 800 Super addresses Singapore's dual challenges: 
                  improving contaminated recycling streams and enhancing waste collection efficiency. The result is a strategic win 
                  for municipalities, operators, and environmental targets—bringing cleaner materials back into the economy, and 
                  smarter systems to the street.
                </p>
                
                {/* Media Coverage */}
                <div className="border-t border-gray-200 pt-6">
                  <h5 className="text-lg font-semibold text-deep-blue mb-3">Media Coverage</h5>
                  <div className="bg-white p-4 rounded-lg border border-gray-100">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-eco-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-eco-green" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h6 className="font-semibold text-deep-blue mb-2">
                          Featured in The Straits Times
                        </h6>
                        <p className="text-gray-600 text-sm mb-3">
                          "Smart recycling boxes pop up at 51 new spots since May, 37 in Ang Mo Kio GRC" - Read about the successful deployment and community impact.
                        </p>
                        <a
                          href="https://www.straitstimes.com/singapore/environment/smart-recycling-boxes-pop-up-at-51-new-spots-since-may-37-in-ang-mo-kio-grc"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-eco-green hover:text-eco-green/80 font-medium text-sm transition-colors duration-200"
                        >
                          Read Full Article
                          <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Case Study 3 - RVM Initiatives */}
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
                EU Compliance
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-deep-blue mb-6">
                RVM Initiatives - EU Approved Technology
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                SG Recycle has developed and deployed Reverse Vending Machines (RVMs) for aluminum cans and PET bottles. 
                These RVMs have been officially approved to fulfil EU's Beverage Container Return Schemes (Deposit Return Systems, DRS), 
                making us a trusted solution partner for global markets.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">EU Regulatory Compliance</p>
                    <p className="text-gray-600">Meets stringent standards for government-led DRS schemes</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">Extended Producer Responsibility</p>
                    <p className="text-gray-600">Empowers beverage companies to meet take-back obligations</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-eco-green rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-deep-blue">Smart Recognition Systems</p>
                    <p className="text-gray-600">Dual capability with contamination reduction and real-time monitoring</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border-l-4 border-eco-green mb-6">
                <h4 className="font-semibold text-deep-blue mb-3">Global Impact</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-eco-green">EU</div>
                    <div className="text-gray-600">Approved Standards</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-eco-green">DRS</div>
                    <div className="text-gray-600">Compliant Technology</div>
                  </div>
                </div>
              </div>

              <div className="bg-deep-blue/5 p-6 rounded-lg border-l-4 border-deep-blue">
                <h4 className="font-semibold text-deep-blue mb-2">Environmental Leadership</h4>
                <p className="text-gray-700 text-sm">
                  Ensures high-quality PET and aluminum recovery, reducing reliance on virgin materials and supporting 
                  global carbon reduction goals through proven circular economy principles.
                </p>
              </div>

              <div className="mt-6">
                <button 
                  onClick={() => {
                    const details = document.getElementById('case-study-details-3');
                    if (details) {
                      details.style.display = details.style.display === 'none' ? 'block' : 'none';
                    }
                  }}
                  className="bg-eco-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-eco-green/90 transition-colors duration-200"
                >
                  Read Full Case Study
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden"
              variants={fadeInUp}
            >
              {/* Image Slider 3 */}
              <div className="relative w-full h-full">
                <div 
                  className="flex transition-transform duration-500 ease-in-out h-full"
                  style={{
                    transform: `translateX(-${((currentSlide + 2) % 3) * 100}%)`
                  }}
                >
                  {/* Image 1 */}
                  <div className="w-full h-full flex-shrink-0 relative bg-gradient-to-br from-deep-blue/10 to-eco-green/10">
                    {!imageErrors[0] ? (
                      <Image
                        src="/images/case-studies/rvm-s88.webp"
                        alt="RVM S88 Machine"
                        fill
                        className="object-cover object-center"
                        onError={() => handleImageError(0)}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/10 to-eco-green/10 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-6xl mb-4">🏪</div>
                          <p className="text-deep-blue font-semibold">RVM S88 Machine</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Image 2 */}
                  <div className="w-full h-full flex-shrink-0 relative bg-gradient-to-br from-eco-green/10 to-sky-blue/10">
                    {!imageErrors[1] ? (
                      <Image
                        src="/images/case-studies/rvm-bottles.webp"
                        alt="PET Bottles and Aluminum Cans"
                        fill
                        className="object-cover object-center"
                        onError={() => handleImageError(1)}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-eco-green/10 to-sky-blue/10 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-6xl mb-4">🥤</div>
                          <p className="text-deep-blue font-semibold">Bottle & Can Collection</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Image 3 */}
                  <div className="w-full h-full flex-shrink-0 relative bg-gradient-to-br from-sky-blue/10 to-deep-blue/10">
                    {!imageErrors[2] ? (
                      <Image
                        src="/images/case-studies/rvm-eu-compliance.webp"
                        alt="EU Compliance and DRS Systems"
                        fill
                        className="object-cover object-top"
                        onError={() => handleImageError(2)}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-sky-blue/10 to-deep-blue/10 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-6xl mb-4">🇪🇺</div>
                          <p className="text-deep-blue font-semibold">EU Compliance</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Dots Indicator */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {[0, 1, 2].map((index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                        ((currentSlide + 2) % 3) === index ? 'bg-eco-green' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>

                {/* Overlay Text */}
                <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-black/30 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-white font-semibold text-lg">RVM S88 Technology</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Expandable Details - Below Grid */}
          <div 
            id="case-study-details-3" 
            style={{ display: 'none' }}
            className="mt-12 space-y-8 animate-fadeIn"
          >
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Why This Matters */}
                <div className="bg-white p-8 rounded-lg border">
                  <h4 className="text-2xl font-semibold text-deep-blue mb-6">Why This Matters</h4>
                  
                  <div className="space-y-6">
                    <div className="border-l-4 border-eco-green pl-6">
                      <h5 className="font-semibold text-deep-blue mb-3">Regulatory Compliance</h5>
                      <p className="text-gray-700 leading-relaxed">
                        Our technology meets the stringent standards of government-led schemes in Europe and Singapore, 
                        making us a trusted solution partner for municipalities, beverage producers, and waste collectors.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-eco-green pl-6">
                      <h5 className="font-semibold text-deep-blue mb-3">Supporting Extended Producer Responsibility (EPR)</h5>
                      <p className="text-gray-700 leading-relaxed">
                        RVMs empower beverage companies to comply with "take-back" obligations under global EPR regulations, 
                        ensuring containers are returned, recycled, and reintegrated into the circular economy.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-eco-green pl-6">
                      <h5 className="font-semibold text-deep-blue mb-3">Boosting Recycling Rates</h5>
                      <p className="text-gray-700 leading-relaxed">
                        By rewarding consumers instantly when they return containers, RVMs drastically improve collection rates 
                        and quality of recyclables, helping nations like Singapore hit recycling and zero waste targets.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Technology & Impact */}
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h4 className="text-2xl font-semibold text-deep-blue mb-6">Technology & Global Impact</h4>
                  
                  <div className="space-y-6">
                    <div>
                      <h5 className="font-semibold text-eco-green mb-4">SG Recycle's Technology</h5>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span><strong>Dual Capability:</strong> Smart recognition systems reduce contamination with real-time monitoring</span>
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span><strong>Scalable Infrastructure:</strong> Designed for public spaces, transport hubs, and retail chains</span>
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span><strong>Global Readiness:</strong> EU-approved standards for worldwide deployment</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-semibold text-eco-green mb-4">Global Impact</h5>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span><strong>Europe:</strong> Collaboration opportunities with EU municipalities under mandatory DRS</span>
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span><strong>Environmental:</strong> High-quality PET and aluminum recovery reduces virgin material reliance</span>
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-eco-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span><strong>Future-Proof:</strong> Technology partner for governments and beverage producers worldwide</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className="mt-8 bg-deep-blue/5 p-8 rounded-lg border-l-4 border-deep-blue">
                <h4 className="text-xl font-semibold text-deep-blue mb-4">Project Summary</h4>
                <p className="text-gray-700 leading-relaxed">
                  SG Recycle's RVM initiatives represent cutting-edge technology that bridges local innovation with global standards. 
                  By achieving EU approval for Deposit Return Systems, we've positioned ourselves as a future-proof partner for 
                  governments and beverage producers worldwide, supporting circular economy goals and environmental sustainability 
                  through proven, scalable solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Call to Action */}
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
