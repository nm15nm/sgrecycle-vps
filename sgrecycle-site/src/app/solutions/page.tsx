'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function SolutionsPage() {
  const products = [
    {
      id: 'rvm-s88',
      name: 'RVM S88',
      title: 'Smart Recycling Machine',
      subtitle: 'Next-generation Reverse Vending Machine',
      description: 'AI-powered recycling machine designed to recognize, collect, and compact beverage containers with advanced hardware and machine learning.',
      image: '/images/products/rvm-s88.webp',
      brochure: '/downloads/rvm-s88-brochure.pdf',
      keyFeatures: [
        {
          title: "Compact & Fully Functional",
          description: "Easy to transport and install, ideal for areas with limited space or low foot traffic",
          icon: "📦"
        },
        {
          title: "AI Recognition",
          description: "Identifies used containers with machine learning, processing up to 40–50 items per minute",
          icon: "🤖"
        },
        {
          title: "360° Barcode Scanning",
          description: "Ensures precise and efficient recognition",
          icon: "🔍"
        },
        {
          title: "Remote Monitoring",
          description: "Real-time capacity tracking and system management",
          icon: "📡"
        },
        {
          title: "Loyalty Programs",
          description: "Integrated with loyalty cards to drive customer engagement",
          icon: "🎁"
        },
        {
          title: "Offline Operation",
          description: "Functions normally even in areas with weak or no network",
          icon: "📶"
        }
      ],
      specs: {
        physical: [
          { label: 'Dimensions (H×W×D)', value: '2100 × 800 × 1200 mm' },
          { label: 'Weight', value: '320 kg' },
          { label: 'Container capacity', value: '1,000 items' },
          { label: 'Power consumption', value: '70W standby' },
          { label: 'Operating temperature', value: '-10°C to +50°C' },
          { label: 'Protection rating', value: 'IP65' }
        ],
        performance: [
          { label: 'Processing speed', value: '40-50 items/minute' },
          { label: 'Recognition accuracy', value: '99.5%' },
          { label: 'Barcode scanning', value: '360° omni-directional' },
          { label: 'Language support', value: 'Multi-language' },
          { label: 'Connectivity', value: '4G, WiFi, Ethernet' },
          { label: 'Update frequency', value: 'Real-time cloud sync' }
        ]
      }
    },
    {
      id: 'solar-bin',
      name: 'Solar Bin',
      title: 'Solar-Powered Smart Compacting Bin',
      subtitle: 'Revolutionary solar-powered smart compactor',
      description: 'Running entirely on solar energy, it combines patented compression technology with sustainable design to reduce costs and carbon footprint.',
      image: '/images/products/solar-bin.webp',
      brochure: '/downloads/solar-bin-brochure.pdf',
      keyFeatures: [
        {
          title: "100% Solar Powered",
          description: "Operates fully on solar energy, even under low light conditions",
          icon: "☀️"
        },
        {
          title: "Massive Capacity",
          description: "Up to 2000L capacity with patented compaction technology",
          icon: "📏"
        },
        {
          title: "Cost Savings",
          description: "Cuts collection and operating costs by up to 90%",
          icon: "💰"
        },
        {
          title: "Smart Monitoring",
          description: "Real-time fill level measurement and cloud-based usage data",
          icon: "📊"
        },
        {
          title: "Durability & Safety",
          description: "Built with 201 stainless steel, ensuring corrosion resistance",
          icon: "🛡️"
        },
        {
          title: "Long Battery Life",
          description: "Can run for up to 3 years without sunlight",
          icon: "🔋"
        }
      ],
      specs: {
        physical: [
          { label: 'Capacity', value: '2000L compacted' },
          { label: 'Dimensions', value: 'Compact footprint' },
          { label: 'Material', value: '201 stainless steel' },
          { label: 'Battery life', value: '3 years without sun' },
          { label: 'Power standby', value: '0.0564W' },
          { label: 'Noise level', value: '<70 dB' }
        ],
        performance: [
          { label: 'Cost savings', value: 'Up to 90%' },
          { label: 'Solar efficiency', value: 'Low light operation' },
          { label: 'Compaction ratio', value: '8:1 compression' },
          { label: 'Fill monitoring', value: 'Real-time sensors' },
          { label: 'Data transmission', value: 'Cloud connectivity' },
          { label: 'Maintenance', value: 'Self-diagnostic' }
        ]
      }
    }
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
              Smart Waste <span className="text-eco-green">Solutions</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Revolutionary smart technology that transforms waste management through AI-powered recycling machines and solar-powered compaction systems.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Products Grid */}
      {products.map((product, index) => (
        <div key={product.id} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
          {/* Product Overview */}
          <motion.section 
            className="py-20"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <div className="container mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <motion.div variants={fadeInUp} className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="mb-4">
                    <span className="text-eco-green font-semibold text-lg">{product.name}</span>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-deep-blue mb-4">
                    {product.title}
                  </h2>
                  <p className="text-xl text-eco-green mb-6 font-medium">
                    {product.subtitle}
                  </p>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {product.description}
                  </p>
                  
                  {/* Key Benefits */}
                  <div className="grid md:grid-cols-2 gap-4">
                    {product.keyFeatures.slice(0, 4).map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <span className="text-2xl">{feature.icon}</span>
                        <div>
                          <h4 className="font-semibold text-deep-blue">{feature.title}</h4>
                          <p className="text-sm text-gray-600">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
                
                <motion.div 
                  className={`relative h-96 lg:h-[500px] ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}
                  variants={fadeInUp}
                >
                  <Image
                    src={product.image}
                    alt={`${product.name} - ${product.title}`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </motion.div>
              </div>
            </div>
          </motion.section>

          {/* Features Grid */}
          <motion.section 
            className={`py-20 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <div className="container mx-auto px-4">
              <motion.div className="text-center mb-16" variants={fadeInUp}>
                <h3 className="text-3xl lg:text-4xl font-bold text-deep-blue mb-6">
                  {product.name} Key Features
                </h3>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {product.keyFeatures.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
                    variants={fadeInUp}
                  >
                    <div className="text-4xl mb-4">{feature.icon}</div>
                    <h4 className="text-xl font-semibold text-deep-blue mb-3">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Technical Specifications */}
          <motion.section 
            className={`py-20 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <div className="container mx-auto px-4">
              <motion.div className="text-center mb-16" variants={fadeInUp}>
                <h3 className="text-3xl lg:text-4xl font-bold text-deep-blue mb-6">
                  {product.name} Specifications
                </h3>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                <motion.div 
                  className="bg-white p-8 rounded-lg shadow-sm border border-gray-100"
                  variants={fadeInUp}
                >
                  <h4 className="text-2xl font-semibold text-deep-blue mb-6">Physical Specifications</h4>
                  <div className="space-y-4">
                    {product.specs.physical.map((spec, idx) => (
                      <div key={idx} className="flex justify-between border-b pb-2">
                        <span className="text-gray-600">{spec.label}</span>
                        <span className="font-medium">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div 
                  className="bg-white p-8 rounded-lg shadow-sm border border-gray-100"
                  variants={fadeInUp}
                >
                  <h4 className="text-2xl font-semibold text-deep-blue mb-6">Performance Features</h4>
                  <div className="space-y-4">
                    {product.specs.performance.map((spec, idx) => (
                      <div key={idx} className="flex justify-between border-b pb-2">
                        <span className="text-gray-600">{spec.label}</span>
                        <span className="font-medium">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>

          {/* Product Download Section */}
          <motion.section 
            className="py-16 bg-deep-blue text-white"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <div className="container mx-auto px-4">
              <motion.div className="text-center" variants={fadeInUp}>
                <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                  Learn More About {product.name}
                </h3>
                <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                  Download our detailed product brochure with complete specifications, installation guidelines, and case studies.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href={product.brochure}
                    download
                    className="bg-eco-green hover:bg-eco-green/90 text-white px-8 py-4 rounded-lg font-semibold transition-colors text-center"
                  >
                    Download {product.name} Brochure (PDF)
                  </a>
                  <a 
                    href="/get-quote"
                    className="border-2 border-white text-white hover:bg-white hover:text-eco-green px-8 py-4 rounded-lg font-semibold transition-colors text-center"
                  >
                    Contact Us
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.section>
        </div>
      ))}

      {/* Final CTA Section */}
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
              Ready to Transform Your Waste Management?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Join leading organizations worldwide who trust SG Recycle's innovative solutions 
              to reduce costs, increase efficiency, and drive sustainability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/get-quote"
                className="bg-white text-eco-green hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors text-center"
              >
                Get Custom Quote
              </a>
              <a 
                href="/case-studies"
                className="border-2 border-white text-white hover:bg-white hover:text-eco-green px-8 py-4 rounded-lg font-semibold transition-colors text-center"
              >
                View Case Studies
              </a>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
