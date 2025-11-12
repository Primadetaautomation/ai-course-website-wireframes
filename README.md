# AI Course Website - Wireframes

React-based wireframes for an AI course learning platform. This repository contains all the UI components and page layouts ready for backend integration in Lovable.

## 📁 Project Structure

```
├── home/              # Homepage components and layout
├── about-us/          # About page
├── courses/           # Course listing page
├── course-detail/     # Individual course page
├── app-solutions/     # App solutions showcase
├── app-detail/        # Individual app detail page
├── how-to-guides/     # Guides listing
├── guide-detail/      # Individual guide page
├── community/         # Community page
└── src/               # Main application entry point
```

## 🚀 Pages Overview

- **Home** (`/`) - Main landing page
- **About Us** (`/about-us`) - Company/platform information
- **Courses** (`/courses`) - Browse all courses
- **Course Detail** (`/courses/:id`) - Individual course details
- **App Solutions** (`/app-solutions`) - AI application solutions
- **App Detail** (`/app-solutions/:id`) - Specific app details
- **How-to Guides** (`/guides`) - Learning guides
- **Guide Detail** (`/guides/:id`) - Individual guide
- **Community** (`/community`) - Community hub

## 🛠️ Tech Stack

- **React 18** - UI framework
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server

## 📦 Installation

```bash
npm install
```

## 🏃 Development

```bash
npm run dev
```

The app will run on `http://localhost:3000`

## 🏗️ Build

```bash
npm run build
```

## 🔗 Lovable Integration

This project is structured to be imported into Lovable for:
- Backend API integration
- Database connectivity (Supabase recommended)
- Authentication system
- Content management
- Deployment

### Recommended Backend Features to Add:

1. **Authentication**
   - User registration/login
   - OAuth integration
   - User profiles

2. **Database Schema**
   - Courses table
   - Users table
   - Enrollments
   - Community posts
   - Guides content

3. **API Endpoints**
   - `/api/courses` - Course CRUD
   - `/api/users` - User management
   - `/api/community` - Community features
   - `/api/guides` - Guide content

4. **Additional Features**
   - Payment integration (for course purchases)
   - Progress tracking
   - Certificate generation
   - Email notifications

## 📝 Notes

- All components are wireframes ready for styling customization
- Routing is pre-configured for all pages
- Components are modular and reusable
- Ready for Tailwind CSS or any CSS framework integration

## 👨‍💻 Author

Primadetaautomation

## 📄 License

MIT
