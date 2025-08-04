import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FiExternalLink,
  FiCalendar,
  FiCheckCircle,
} from 'react-icons/fi';
import './Portfolio.css';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  // Mechanical engineering case studies
  const caseStudies = [
    {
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
      }
    },
    {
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
      }
    },
    {
      id: 3,
      title: "Finite Element Analysis for Bridge Components",
      subtitle: "Structural FEA for highway bridge retrofit",
      category: "fea",
      categoryLabel: "Simulation & Analysis",
      client: "City Infrastructure Dept.",
      duration: "2 months",
      team: "3 engineers",
      image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80",
      heroImage: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1200&q=80",
      challenge: "Assess the safety and lifespan of aging bridge components under increased traffic loads.",
      solution: "Performed detailed FEA simulations to identify stress concentrations and recommend reinforcement strategies.",
      results: [
        "Extended bridge lifespan by 20 years",
        "Identified critical stress points",
        "Optimized retrofit design",
        "Ensured compliance with safety codes"
      ],
      technologies: ["ANSYS", "SolidWorks Simulation", "Matlab"],
      features: [
        "Nonlinear FEA",
        "Fatigue analysis",
        "Load case simulation",
        "Design optimization"
      ],
      testimonial: {
        text: "The FEA study was crucial for our retrofit project. It gave us confidence in the safety and durability of the bridge.",
        author: "David Lee",
        position: "Lead Engineer, City Infrastructure Dept."
      },
      links: {
        live: "#",
        github: "#"
      },
      stats: {
        components: "120+",
        lifespan: "+20 yrs",
        safety: "100%"
      }
    },
    {
      id: 4,
      title: "CAD Automation for Custom Machinery",
      subtitle: "Parametric design automation for OEM",
      category: "cad",
      categoryLabel: "CAD & Design Automation",
      client: "MachinaTech",
      duration: "3 months",
      team: "2 engineers",
      image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
      heroImage: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80",
      challenge: "Reduce engineering lead time for custom machine designs and eliminate repetitive CAD tasks.",
      solution: "Developed parametric CAD templates and automated drawing generation using API scripting.",
      results: [
        "70% reduction in design time",
        "Fewer design errors",
        "Rapid quote turnaround",
        "Improved customer satisfaction"
      ],
      technologies: ["SolidWorks API", "AutoCAD", "Python"],
      features: [
        "Parametric templates",
        "Automated BOM generation",
        "Drawing automation",
        "Custom macros"
      ],
      testimonial: {
        text: "The CAD automation tools have transformed our engineering workflow. We can deliver custom machines faster than ever.",
        author: "Priya Patel",
        position: "Engineering Lead, MachinaTech"
      },
      links: {
        live: "#",
        github: "#"
      },
      stats: {
        projects: "50+",
        timeSaved: "70%",
        errors: "-90%"
      }
    },
    {
      id: 5,
      title: "Plant Layout Optimization",
      subtitle: "Lean manufacturing layout for food processing plant",
      category: "plant-layout",
      categoryLabel: "Plant Design & Optimization",
      client: "FreshFoods Inc.",
      duration: "5 months",
      team: "4 engineers",
      image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
      heroImage: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1200&q=80",
      challenge: "Increase throughput and reduce waste in a high-volume food processing facility.",
      solution: "Used simulation and lean principles to redesign the plant layout, optimize material flow, and minimize bottlenecks.",
      results: [
        "20% increase in throughput",
        "Reduced waste by 15%",
        "Improved worker safety",
        "Shorter changeover times"
      ],
      technologies: ["AutoCAD Plant 3D", "FlexSim", "Excel VBA"],
      features: [
        "Material flow simulation",
        "Lean layout design",
        "Bottleneck analysis",
        "Safety improvements"
      ],
      testimonial: {
        text: "The new plant layout has made a huge difference in our operations. We're more efficient and our staff are happier.",
        author: "Carlos Gomez",
        position: "Operations Manager, FreshFoods Inc."
      },
      links: {
        live: "#",
        github: "#"
      },
      stats: {
        throughput: "+20%",
        waste: "-15%",
        safety: "+10%"
      }
    },
    {
      id: 6,
      title: "3D Printing for Rapid Prototyping",
      subtitle: "Additive manufacturing for product development",
      category: "3d-printing",
      categoryLabel: "Additive Manufacturing",
      client: "InnoFab Labs",
      duration: "1 month",
      team: "2 engineers",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
      heroImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
      challenge: "Accelerate product development cycles with rapid prototyping and functional testing.",
      solution: "Implemented in-house 3D printing for quick iteration, functional testing, and design validation.",
      results: [
        "Prototyping time reduced by 80%",
        "Lowered development costs",
        "Faster go-to-market",
        "Improved product quality"
      ],
      technologies: ["Ultimaker S5", "Fusion 360", "Cura"],
      features: [
        "Rapid prototyping",
        "Functional testing",
        "Design validation",
        "Material selection"
      ],
      testimonial: {
        text: "3D printing has revolutionized our R&D. We can test ideas in days instead of weeks.",
        author: "Emily Zhang",
        position: "Product Designer, InnoFab Labs"
      },
      links: {
        live: "#",
        github: "#"
      },
      stats: {
        prototypes: "100+",
        timeSaved: "80%",
        cost: "-30%"
      }
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'hvac', label: 'HVAC Engineering' },
    { id: 'automation', label: 'Industrial Automation' },
    { id: 'fea', label: 'Simulation & Analysis' },
    { id: 'cad', label: 'CAD & Design Automation' },
    { id: 'plant-layout', label: 'Plant Design & Optimization' },
    { id: '3d-printing', label: 'Additive Manufacturing' }
  ];

  const filteredCaseStudies = activeFilter === 'all' 
    ? caseStudies 
    : caseStudies.filter(study => study.category === activeFilter);

  return (
    <div className="portfolio-page" style={{ marginTop: '80px' }}>
      {/* Hero Section */}
      <section className="portfolio-hero py-20 bg-gradient-primary text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-6">Case Studies</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Explore our successful projects in mechanical engineering and see how we've helped clients achieve remarkable results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="portfolio-filters py-8 bg-gray-50">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-2 rounded-full transition-all ${
                  activeFilter === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="portfolio-content py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCaseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="case-study-card bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Project Image */}
                <div className="case-study-image">
                  <img 
                    src={study.image} 
                    alt={study.title}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="w-full h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                    <div className="text-center">
                      <h3 className="text-xl font-bold mb-2">{study.title}</h3>
                      <p className="text-sm opacity-90">{study.subtitle}</p>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {study.categoryLabel}
                    </span>
                    <div className="flex items-center text-sm text-gray-600">
                      <FiCalendar className="mr-1" />
                      {study.duration}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-2">{study.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{study.challenge}</p>

                  {/* Key Results */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-sm text-gray-700 mb-2">Key Results:</h4>
                    <ul className="space-y-1">
                      {study.results.slice(0, 2).map((result, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <FiCheckCircle className="text-green-500 mr-2 flex-shrink-0" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-sm text-gray-700 mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-1">
                      {study.technologies.slice(0, 3).map((tech, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          {tech}
                        </span>
                      ))}
                      {study.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          +{study.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                    {Object.entries(study.stats).slice(0, 3).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-lg font-bold text-blue-600">{value}</div>
                        <div className="text-xs text-gray-500 capitalize">{key}</div>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="case-study-links">
                    <Link
                      to={`/portfolio/${study.id}`}
                      className="case-study-action"
                    >
                      View Case Study
                    </Link>
                    {study.links.live && (
                      <a
                        href={study.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-study-external"
                        aria-label="View Live Project"
                      >
                        <FiExternalLink />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredCaseStudies.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">No case studies found for this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="portfolio-cta py-16 bg-gray-50">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help you achieve similar results for your business. 
              Our team is ready to turn your vision into reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get Free Consultation
              </Link>
              <Link to="/services" className="btn btn-outline btn-lg">
                View Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio; 