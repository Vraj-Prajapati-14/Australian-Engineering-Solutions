# Category Management System Setup

This document explains how to set up and use the new dynamic category management system for the Australian Engineering Solutions website.

## Overview

The category management system allows you to dynamically create, edit, and manage categories for:
- Services
- Projects  
- Blog Posts
- Team Departments
- Testimonials

## Features

- **Dynamic Categories**: No more hardcoded enum values
- **Admin Interface**: Full CRUD operations through the admin panel
- **Type-based Organization**: Categories are organized by type (service, project, blog, team, testimonial)
- **Active/Inactive Status**: Toggle categories on/off without deleting them
- **Search & Filter**: Find categories quickly in the admin interface

## Setup Instructions

### 1. Run the Seed Script

First, populate your database with initial categories:

```bash
node seed-categories.js
```

This will create the following initial categories:

**Service Categories:**
- Mechanical Design & Engineering
- HVAC & Building Systems
- Simulation & Analysis
- Prototyping & Visualization
- Software & Training
- Operational Consulting

**Project Categories:**
- Mechanical Design
- HVAC Systems
- Product Development
- Simulation & Analysis
- Prototyping
- Process Improvement

**Blog Categories:**
- Mechanical Design
- HVAC Systems
- Simulation & Analysis
- Industry Insights
- Technology Trends
- Case Studies
- Best Practices

**Team Departments:**
- Mechanical Design
- HVAC Engineering
- Simulation & Analysis
- Project Management
- Quality Assurance
- Research & Development

**Testimonial Categories:**
- Mechanical Design
- HVAC Systems
- Simulation & Analysis
- Consulting
- Training
- General

### 2. Access the Category Management

1. Log into the admin panel at `/admin/login`
2. Navigate to "Categories" in the sidebar
3. You'll see the Category Management interface

## API Endpoints

### Public Endpoints

- `GET /api/categories` - Get all active categories
- `GET /api/categories/:type` - Get categories by type (e.g., `/api/categories/service`)
- `GET /api/categories/types/all` - Get all category types

### Admin Endpoints (Require Authentication)

- `GET /api/categories/all` - Get all categories (including inactive)
- `POST /api/categories` - Create a new category
- `PUT /api/categories/:id` - Update a category
- `DELETE /api/categories/:id` - Delete a category

## Using Categories in Admin Forms

The admin forms for Services, Projects, and Blog posts now automatically fetch categories from the database instead of using hardcoded values.

### Service Admin
- Categories are fetched from `/api/categories/service`
- Only active service categories are shown

### Project Admin  
- Categories are fetched from `/api/categories/project`
- Only active project categories are shown

### Blog Admin
- Categories are fetched from `/api/categories/blog`
- Only active blog categories are shown

## Category Management Interface

### Adding a New Category

1. Click "Add Category" button
2. Fill in the form:
   - **Category Name**: The display name (e.g., "Web Development")
   - **Category Type**: Select the type (service, project, blog, team, testimonial)
   - **Active**: Check to make the category available for use
3. Click "Create Category"

### Editing a Category

1. Click the edit icon (pencil) next to any category
2. Modify the name, type, or status
3. Click "Update Category"

### Deactivating a Category

1. Click the eye icon to toggle active/inactive status
2. Inactive categories won't appear in admin forms but are preserved in the database

### Deleting a Category

1. Click the delete icon (trash) next to any category
2. Confirm the deletion
3. **Warning**: This will permanently remove the category and may affect existing content

## Best Practices

### Category Naming
- Use clear, descriptive names
- Be consistent with naming conventions
- Avoid duplicate names within the same type

### Category Organization
- Group related categories by type
- Use specific names rather than generic ones
- Consider the user experience when naming categories

### Category Management
- Deactivate categories instead of deleting when possible
- Regularly review and clean up unused categories
- Test new categories before making them active

## Troubleshooting

### "Failed to fetch categories" Error

If you see this error in the admin panel:

1. **Check Database Connection**: Ensure MongoDB is running
2. **Run Seed Script**: Make sure categories exist in the database
3. **Check API Routes**: Verify the categories route is properly registered
4. **Check Authentication**: Ensure you're logged in as admin

### Categories Not Appearing in Forms

1. **Check Category Status**: Ensure categories are marked as active
2. **Check Category Type**: Verify the category type matches the form (service, project, blog, etc.)
3. **Refresh the Page**: Try refreshing the admin page

### API Errors

1. **Check Server Logs**: Look for error messages in the console
2. **Verify Route Registration**: Ensure categories route is added to server.js
3. **Check Authentication**: Verify JWT token is valid

## Migration from Enum-based Categories

If you're migrating from the old enum-based system:

1. **Backup Data**: Export existing content
2. **Run Seed Script**: Populate new category system
3. **Update Content**: Manually update existing content to use new categories
4. **Test Thoroughly**: Verify all functionality works correctly

## Support

For issues or questions about the category management system:

1. Check this documentation
2. Review server logs for error messages
3. Verify database connectivity
4. Test API endpoints directly

---

**Note**: The category management system is designed to be flexible and scalable. You can add new category types in the future by extending the system as needed.