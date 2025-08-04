import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiArrowLeft, 
  FiExternalLink, 
  FiUsers, 
  FiCalendar, 
  FiTarget,
  FiCheckCircle,
  FiStar,
  FiTrendingUp
} from 'react-icons/fi';
import './CaseStudyDetail.css';

const CaseStudyDetail = () => {
  const { id } = useParams();

  // Static case study data (matches engineering projects from Portfolio.js)
  const caseStudies = {
    1: {
      id: 1,
      title: "HVAC System Design for Commercial Tower",
      subtitle: "Energy-efficient HVAC for 30-story building",
      category: "hvac",
      categoryLabel: "HVAC Engineering",
      client: "Skyline Towers",
      duration: "6 months",
      team: "5 engineers",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      heroImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      challenge: "Design a high-efficiency HVAC system for a new commercial skyscraper, meeting strict energy and comfort standards.",
      solution: "Developed a zoned VRF system with smart controls, integrated with BMS for real-time monitoring and optimization.",
      results: [
        "30% reduction in energy consumption",
        "LEED Gold certification achieved",
        "Improved occupant comfort",
        "Zero downtime during commissioning"
      ],
      technologies: ["AutoCAD", "Revit MEP", "Trane Trace 700", "IoT Sensors"],
      features: [
        "Zoned VRF system",
        "Smart thermostats",
        "BMS integration",
        "Energy modeling"
      ],
      testimonial: {
        text: "The new HVAC system exceeded our expectations for efficiency and comfort. The building runs smoothly year-round.",
        author: "John Smith",
        position: "Facilities Manager, Skyline Towers"
      },
      links: {
        live: "#",
        github: "#"
      },
      stats: {
        floors: "30",
        area: "60,000 m²",
        savings: "30%"
      },
      process: [
        { phase: "Requirements Gathering", description: "Met with client to define comfort and efficiency goals.", duration: "2 weeks" },
        { phase: "System Design", description: "Created detailed HVAC layouts and selected equipment.", duration: "4 weeks" },
        { phase: "Modeling & Simulation", description: "Simulated energy usage and airflow for all zones.", duration: "3 weeks" },
        { phase: "Installation & Commissioning", description: "Oversaw installation and system startup.", duration: "12 weeks" },
        { phase: "Handover & Support", description: "Trained building staff and provided ongoing support.", duration: "3 weeks" }
      ]
    },
    2: {
      id: 2,
      title: "Robotic Welding Automation",
      subtitle: "Automated welding cell for manufacturing plant",
      category: "automation",
      categoryLabel: "Industrial Automation",
      client: "SteelWorks Ltd.",
      duration: "4 months",
      team: "4 engineers",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      heroImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
      challenge: "Increase throughput and quality in the welding line while reducing labor costs.",
      solution: "Designed and implemented a robotic welding cell with vision-based seam tracking and automated quality inspection.",
      results: [
        "50% increase in production rate",
        "Consistent weld quality",
        "Reduced labor costs by 40%",
        "Improved workplace safety"
      ],
      technologies: ["ABB RobotStudio", "SolidWorks", "PLC", "Machine Vision"],
      features: [
        "Robotic arm integration",
        "Vision-based seam tracking",
        "Automated inspection",
        "Remote monitoring"
      ],
      testimonial: {
        text: "The automation project delivered rapid ROI and set a new standard for our plant's efficiency.",
        author: "Lisa Brown",
        position: "Production Manager, SteelWorks Ltd."
      },
      links: {
        live: "#",
        github: "#"
      },
      stats: {
        robots: "3",
        throughput: "+50%",
        labor: "-40%"
      },
      process: [
        { phase: "Analysis & Planning", description: "Assessed current welding process and identified automation opportunities.", duration: "2 weeks" },
        { phase: "Cell Design", description: "Designed robotic cell layout and selected equipment.", duration: "3 weeks" },
        { phase: "Programming & Integration", description: "Developed robot programs and integrated vision system.", duration: "6 weeks" },
        { phase: "Testing & Optimization", description: "Tested cell, optimized cycle times, and trained operators.", duration: "3 weeks" },
        { phase: "Deployment", description: "Deployed cell to production and provided support.", duration: "2 weeks" }
      ]
    }
    // Add more case studies as needed, matching Portfolio.js
  };

  const caseStudy = caseStudies[id];

  if (!caseStudy) {
    return (
      <div className="case-study-not-found">
        <div className="container">
          <div className="text-center py-20">
            <h1 className="text-3xl font-bold mb-4">Case Study Not Found</h1>
            <p className="text-gray-600 mb-8">The case study you're looking for doesn't exist.</p>
            <Link to="/portfolio" className="btn btn-primary">
              <FiArrowLeft className="mr-2" />
              Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="case-study-detail" style={{ marginTop: '80px' }}>
      {/* Hero Section */}
      <section className="case-study-hero py-20 bg-gradient-primary text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/portfolio" className="inline-flex items-center text-white mb-6 hover:text-blue-200 transition-colors">
              <FiArrowLeft className="mr-2" />
              Back to Portfolio
            </Link>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm mb-4 inline-block">
                  {caseStudy.categoryLabel}
                </span>
                <h1 className="text-4xl lg:text-5xl font-bold mb-4">{caseStudy.title}</h1>
                <p className="text-xl mb-6 opacity-90">{caseStudy.subtitle}</p>
                <div className="flex flex-wrap gap-6 text-sm">
                  <div className="flex items-center">
                    <FiUsers className="mr-2" />
                    <span>{caseStudy.team}</span>
                  </div>
                  <div className="flex items-center">
                    <FiCalendar className="mr-2" />
                    <span>{caseStudy.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <FiTarget className="mr-2" />
                    <span>{caseStudy.client}</span>
                  </div>
                </div>
              </div>
              <div className="case-study-hero-image">
                <div className="w-full h-64 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-2">{caseStudy.title}</h3>
                    <p className="opacity-90">{caseStudy.subtitle}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="project-overview py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Challenge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
              <p className="text-lg text-gray-700 leading-relaxed">{caseStudy.challenge}</p>
            </motion.div>
            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-50 p-6 rounded-lg"
            >
              <h3 className="text-xl font-bold mb-4">Project Stats</h3>
              <div className="space-y-4">
                {Object.entries(caseStudy.stats).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="text-gray-600 capitalize">{key}</span>
                    <span className="font-bold text-blue-600">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="solution-section py-16 bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-3xl font-bold mb-6 text-center">Our Solution</h2>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto text-center leading-relaxed">
              {caseStudy.solution}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Results */}
      <section className="results-section py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-center">Key Results</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudy.results.map((result, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                  <div className="flex items-center mb-3">
                    <FiTrendingUp className="text-green-500 mr-3 text-xl" />
                    <h3 className="font-semibold">Result {index + 1}</h3>
                  </div>
                  <p className="text-gray-700">{result}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technologies & Features */}
      <section className="tech-features-section py-16 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Technologies */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-6">Technologies Used</h2>
              <div className="grid grid-cols-2 gap-3">
                {caseStudy.technologies.map((tech, index) => (
                  <div key={index} className="bg-white px-4 py-3 rounded-lg border border-gray-200 text-center">
                    <span className="font-medium text-gray-800">{tech}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            {/* Features */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Key Features</h2>
              <div className="space-y-3">
                {caseStudy.features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <FiCheckCircle className="text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="process-section py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-center">Development Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {caseStudy.process.map((phase, index) => (
                <div key={index} className="text-center">
                  <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                    {index + 1}
                  </div>
                  <h3 className="font-semibold mb-2">{phase.phase}</h3>
                  <p className="text-sm text-gray-600 mb-2">{phase.description}</p>
                  <span className="text-xs text-blue-600 font-medium">{phase.duration}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="testimonial-section py-16 bg-gradient-primary text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="flex justify-center mb-6">
              <FiStar className="text-yellow-400 text-2xl" />
            </div>
            <blockquote className="text-xl italic mb-6">
              "{caseStudy.testimonial.text}"
            </blockquote>
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
                <FiUsers className="text-xl" />
              </div>
              <div className="text-left">
                <div className="font-semibold">{caseStudy.testimonial.author}</div>
                <div className="text-sm opacity-90">{caseStudy.testimonial.position}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-16 bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help you achieve similar results for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get Free Consultation
              </Link>
              <Link to="/portfolio" className="btn btn-outline btn-lg">
                View More Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetail;