// Form validation utility for admin components

export const validateRequiredFields = (formData, requiredFields) => {
  const missingFields = [];
  
  requiredFields.forEach(field => {
    if (!formData[field] || formData[field].toString().trim() === '') {
      missingFields.push(field);
    }
  });
  
  return {
    isValid: missingFields.length === 0,
    missingFields
  };
};

export const formatArrayFields = (formData, arrayFields) => {
  const formatted = { ...formData };
  
  arrayFields.forEach(field => {
    if (formData[field]) {
      if (typeof formData[field] === 'string') {
        formatted[field] = formData[field].split(/[,\n]/).map(item => item.trim()).filter(Boolean);
      }
    } else {
      formatted[field] = [];
    }
  });
  
  return formatted;
};

export const generateMetaFields = (formData, titleField, descriptionField) => {
  return {
    metaTitle: formData.metaTitle || formData[titleField] || '',
    metaDescription: formData.metaDescription || 
      (formData[descriptionField] ? formData[descriptionField].substring(0, 160) : '')
  };
};

// Validation schemas for different forms
export const validationSchemas = {
  project: {
    requiredFields: ['title', 'description', 'category', 'client', 'location', 'duration', 'mainImage'],
    arrayFields: ['technologies', 'challenges', 'solutions', 'results', 'keywords'],
    metaFields: {
      titleField: 'title',
      descriptionField: 'description'
    }
  },
  
  service: {
    requiredFields: ['title', 'description', 'category', 'image'],
    arrayFields: ['features', 'benefits', 'keywords'],
    metaFields: {
      titleField: 'title',
      descriptionField: 'description'
    }
  },
  
  blog: {
    requiredFields: ['title', 'content', 'excerpt', 'category', 'author', 'image'],
    arrayFields: ['tags', 'keywords'],
    metaFields: {
      titleField: 'title',
      descriptionField: 'excerpt'
    }
  }
};

// Main validation function
export const validateAndFormatFormData = (formData, formType) => {
  const schema = validationSchemas[formType];
  if (!schema) {
    throw new Error(`Unknown form type: ${formType}`);
  }
  
  // Validate required fields
  const validation = validateRequiredFields(formData, schema.requiredFields);
  if (!validation.isValid) {
    return {
      isValid: false,
      error: `Please fill in all required fields: ${validation.missingFields.join(', ')}`
    };
  }
  
  // Format array fields
  const formatted = formatArrayFields(formData, schema.arrayFields);
  
  // Generate meta fields
  const metaFields = generateMetaFields(formData, schema.metaFields.titleField, schema.metaFields.descriptionField);
  
  return {
    isValid: true,
    data: { ...formatted, ...metaFields }
  };
};

// Error message formatter
export const formatErrorMessage = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  
  if (error.response?.data?.errors) {
    const errors = error.response.data.errors;
    if (Array.isArray(errors)) {
      return errors.map(e => e.msg).join(', ');
    }
    return Object.values(errors).join(', ');
  }
  
  return error.message || 'An unexpected error occurred';
};