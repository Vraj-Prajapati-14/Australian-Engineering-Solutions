import { 
  FaCogs, 
  FaSnowflake, 
  FaChartLine, 
  FaCube, 
  FaLaptopCode, 
  FaIndustry,
  FaDraftingCompass,
  FaBoxes,
  FaTools,
  FaRulerCombined,
  FaBuilding,
  FaChartBar,
  Fa3d,
  FaPalette,
  FaGraduationCap,
  FaUsers
} from 'react-icons/fa';

// Service icons mapping
export const serviceIcons = {
  // Mechanical Design & Engineering
  'Sheet Metal Design': FaDraftingCompass,
  'Product Design': FaBoxes,
  'Reverse Engineering & Product Re-Design': FaTools,
  'DFM & DFMA Drawings': FaRulerCombined,
  
  // HVAC & Building Systems
  'HVAC Design & Drafting': FaSnowflake,
  'BIM Services': FaBuilding,
  
  // Simulation & Analysis
  'Finite Element Analysis (FEA)': FaChartBar,
  
  // Prototyping & Visualization
  'Custom 3D Prototyping': FaCube,
  '3D Rendering & Visualization': FaPalette,
  
  // Software & Training
  'CAD/CAE Software Training': FaGraduationCap,
  
  // Operational Consulting
  'Lean Manufacturing & Process Improvement': FaIndustry,
  
  // Default icons for categories
  'Mechanical Design & Engineering': FaCogs,
  'HVAC & Building Systems': FaSnowflake,
  'Simulation & Analysis': FaChartLine,
  'Prototyping & Visualization': FaCube,
  'Software & Training': FaLaptopCode,
  'Operational Consulting': FaIndustry,
  
  // General icons
  'default': FaCogs,
  'team': FaUsers,
  '3d': Fa3d
};

// Get icon component by service name
export const getServiceIcon = (serviceName) => {
  return serviceIcons[serviceName] || serviceIcons.default;
};

// Get icon component by category
export const getCategoryIcon = (category) => {
  return serviceIcons[category] || serviceIcons.default;
};

// Service categories with descriptions
export const serviceCategories = [
  {
    name: 'Mechanical Design & Engineering',
    description: 'Comprehensive mechanical design and engineering solutions',
    icon: FaCogs,
    color: '#1e3a8a'
  },
  {
    name: 'HVAC & Building Systems',
    description: 'HVAC design and building information modeling services',
    icon: FaSnowflake,
    color: '#3b82f6'
  },
  {
    name: 'Simulation & Analysis',
    description: 'Advanced simulation and finite element analysis',
    icon: FaChartLine,
    color: '#dc2626'
  },
  {
    name: 'Prototyping & Visualization',
    description: '3D prototyping and visualization services',
    icon: FaCube,
    color: '#f59e0b'
  },
  {
    name: 'Software & Training',
    description: 'CAD/CAE software training and support',
    icon: FaLaptopCode,
    color: '#059669'
  },
  {
    name: 'Operational Consulting',
    description: 'Lean manufacturing and process improvement',
    icon: FaIndustry,
    color: '#7c3aed'
  }
];

// Get category by name
export const getCategory = (categoryName) => {
  return serviceCategories.find(cat => cat.name === categoryName);
};

// Get all categories
export const getAllCategories = () => {
  return serviceCategories;
}; 