'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function GlossaryPage() {
  const glossaryCategories = [
    {
      title: "For Municipalities & Governments",
      terms: [
        {
          term: "Data-Driven Insights",
          definition: "SG Recycle's AI-powered dashboards help governments make informed decisions, optimize budgets, and measure progress toward sustainability goals."
        },
        {
          term: "Circular Economy",
          definition: "With SG Recycle's smart bins tracking material flows, cities can close the loop and recover more resources — aligning with global circular economy frameworks."
        },
        {
          term: "Sustainability",
          definition: "More than a buzzword — it's measurable with SG Recycle. Our systems provide cities with verifiable data for climate action and green reporting."
        },
        {
          term: "Operational Efficiency",
          definition: "Singapore-born, globally tested: our technology helps municipalities cut costs by collecting only when bins are full, not on fixed schedules."
        },
        {
          term: "Smart City",
          definition: "Waste is often overlooked in smart city planning. SG Recycle integrates it, making cleaner streets and efficient operations part of a city's digital DNA."
        },
        {
          term: "Carbon Footprint",
          definition: "By reducing unnecessary truck trips, SG Recycle helps governments meet emissions reduction commitments while saving taxpayer money."
        },
        {
          term: "Landfill Diversion",
          definition: "Our smart bins and analytics highlight what can be recycled or recovered — reducing landfill dependency and extending site lifespans."
        },
        {
          term: "Zero Waste",
          definition: "A bold vision many governments share. SG Recycle provides the data backbone to track progress and accelerate policies."
        },
        {
          term: "Municipal Solid Waste (MSW)",
          definition: "Everyday urban waste, now manageable with SG Recycle's monitoring tools that detect volumes, composition, and trends in real time."
        },
        {
          term: "Regulatory Compliance",
          definition: "SG Recycle simplifies complex reporting by generating transparent, auditable data that aligns with local and international mandates."
        }
      ]
    },
    {
      title: "For Waste Collectors & Operators",
      terms: [
        {
          term: "Smart Bin",
          definition: "Our AI-powered bins prevent overflow, reduce complaints, and make waste collection more predictable."
        },
        {
          term: "IoT (Internet of Things)",
          definition: "SG Recycle's connected bins and cloud platform give operators live visibility, reducing blind spots in urban waste operations."
        },
        {
          term: "Fill-Level Sensor",
          definition: "Reliable and precise sensors that keep collectors one step ahead of demand."
        },
        {
          term: "Waste Overflow",
          definition: "A problem solved — SG Recycle alerts crews before bins spill over, protecting public spaces and reputation."
        },
        {
          term: "Predictive Analytics",
          definition: "Powered by real-world data from projects across Europe and Asia, SG Recycle helps plan routes and workforce allocation smarter."
        },
        {
          term: "Resource Efficiency",
          definition: "Every truck trip counts. SG Recycle helps operators save fuel, man-hours, and costs with intelligent scheduling."
        },
        {
          term: "Smart Infrastructure",
          definition: "Beyond bins: a complete ecosystem of data, insights, and connectivity to modernize waste operations."
        }
      ]
    },
    {
      title: "For Recyclers",
      terms: [
        {
          term: "Recycling Contamination",
          definition: "SG Recycle's monitoring reduces cross-contamination at the source, improving yield and reducing reprocessing costs."
        },
        {
          term: "Recycling Rate",
          definition: "With clearer streams and better data, SG Recycle helps boost recycling rates that recyclers and governments can rely on."
        },
        {
          term: "Circular Economy",
          definition: "By giving recyclers higher-quality material streams, SG Recycle ensures resources re-enter the production cycle effectively."
        },
        {
          term: "Data-Driven Insights",
          definition: "Transparency into waste flows allows recyclers to forecast, invest, and expand capacity confidently."
        }
      ]
    },
    {
      title: "For Producers / Companies (EPR Obligations)",
      terms: [
        {
          term: "Extended Producer Responsibility (EPR)",
          definition: "SG Recycle's reporting tools give producers clear visibility on collection and recycling rates — ensuring compliance at lower costs."
        },
        {
          term: "Regulatory Compliance",
          definition: "No more guesswork. SG Recycle provides accurate, real-time reports that meet audit and regulatory requirements."
        },
        {
          term: "Circular Economy",
          definition: "Producers can demonstrate leadership by contributing to closed-loop solutions powered by SG Recycle data."
        },
        {
          term: "Recycling Rate",
          definition: "A compliance KPI. SG Recycle helps track and report recycling rates to meet local and international benchmarks."
        },
        {
          term: "Environmental Stewardship",
          definition: "Partnering with SG Recycle strengthens ESG narratives, positioning companies as responsible leaders in sustainability."
        }
      ]
    },
    {
      title: "For Communities / Public",
      terms: [
        {
          term: "Sustainability",
          definition: "SG Recycle empowers individuals to be part of the change — every recycled bottle or can adds up."
        },
        {
          term: "Waste Overflow",
          definition: "Cleaner public spaces through smarter bins mean a better quality of life for communities."
        },
        {
          term: "Smart City",
          definition: "Citizens can see and feel the benefits of living in cities that use SG Recycle's technology."
        },
        {
          term: "Zero Waste",
          definition: "SG Recycle helps communities take small steps toward big change, supporting city-wide zero waste goals."
        },
        {
          term: "Environmental Stewardship",
          definition: "By engaging with smart recycling programs, citizens help shape greener, healthier cities."
        }
      ]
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
              Recycling <span className="text-eco-green">Glossary</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Understanding the language of sustainability and smart recycling. Explore key terms and concepts that shape Singapore's circular economy.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Glossary Terms */}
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
              Key Terms & Definitions
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From basic recycling concepts to advanced sustainability terminology, this comprehensive 
              glossary helps you navigate the world of smart recycling and circular economy.
            </p>
          </motion.div>

          <div className="space-y-12 max-w-6xl mx-auto">
            {glossaryCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                className="bg-white rounded-xl p-8 shadow-lg"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-bold text-deep-blue mb-6 pb-4 border-b-2 border-eco-green/20">
                  {category.title}
                </h3>
                <div className="grid gap-6 md:grid-cols-2">
                  {category.terms.map((item, termIndex) => (
                    <div
                      key={termIndex}
                      className="bg-gray-50 p-6 rounded-lg border-l-4 border-eco-green hover:bg-gray-100 transition-colors"
                    >
                      <h4 className="text-lg font-semibold text-deep-blue mb-3">
                        {item.term}
                      </h4>
                      <p className="text-gray-600 leading-relaxed">
                        {item.definition}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact CTA */}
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
              Questions About Recycling?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Our sustainability experts are here to help. Get personalized guidance on implementing 
              smart recycling solutions for your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/get-quote"
                className="bg-white text-eco-green hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors text-center"
              >
                Ask Our Experts
              </a>
              <a 
                href="/get-quote"
                className="border-2 border-white text-white hover:bg-white hover:text-eco-green px-8 py-4 rounded-lg font-semibold transition-colors text-center"
              >
                Schedule Consultation
              </a>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
