import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Layout Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Portfolio from './pages/Portfolio';
import ProjectDetail from './pages/ProjectDetail';
import Team from './pages/Team';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import NotFound from './pages/NotFound';
import CaseStudyDetail from './pages/CaseStudyDetail';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import DashboardHome from './pages/admin/DashboardHome';
import ServiceAdmin from './pages/admin/ServiceAdmin';
import ProjectAdmin from './pages/admin/ProjectAdmin';
import TeamAdmin from './pages/admin/TeamAdmin';
import BlogAdmin from './pages/admin/BlogAdmin';
import CategoryAdmin from './pages/admin/CategoryAdmin';
import TestimonialAdmin from './pages/admin/TestimonialAdmin';
import Contacts from './pages/admin/Contacts';
import VisitorAdmin from './pages/admin/VisitorAdmin';
import ProtectedRoute from './pages/admin/ProtectedRoute';

// Utils
import { trackVisitor } from './utils/visitorTracker';

// Styles
import './App.css';

function App() {
  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100
    });

    // Track visitor
    trackVisitor();
  }, []);

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <>
              <Header />
              <main>
                <Home />
              </main>
              <Footer />
            </>
          } />
          <Route path="/about" element={
            <>
              <Header />
              <main>
                <About />
              </main>
              <Footer />
            </>
          } />
          <Route path="/services" element={
            <>
              <Header />
              <main>
                <Services />
              </main>
              <Footer />
            </>
          } />
          <Route path="/services/:slug" element={
            <>
              <Header />
              <main>
                <ServiceDetail />
              </main>
              <Footer />
            </>
          } />
          <Route path="/portfolio" element={
            <>
              <Header />
              <main>
                <Portfolio />
              </main>
              <Footer />
            </>
          } />
          <Route path="/portfolio/:id" element={
            <>
              <Header />
              <main>
                <CaseStudyDetail />
              </main>
              <Footer />
            </>
          } />
          <Route path="/team" element={
            <>
              <Header />
              <main>
                <Team />
              </main>
              <Footer />
            </>
          } />
          <Route path="/blog" element={
            <>
              <Header />
              <main>
                <Blog />
              </main>
              <Footer />
            </>
          } />
          <Route path="/blog/:slug" element={
            <>
              <Header />
              <main>
                <BlogDetail />
              </main>
              <Footer />
            </>
          } />
          <Route path="/contact" element={
            <>
              <Header />
              <main>
                <Contact />
              </main>
              <Footer />
            </>
          } />
          <Route path="/admin/login" element={<AdminLogin />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute />}>
            <Route element={<AdminDashboard />}>
              <Route index element={<DashboardHome />} />
              <Route path="dashboard" element={<DashboardHome />} />
              <Route path="services" element={<ServiceAdmin />} />
              <Route path="projects" element={<ProjectAdmin />} />
              <Route path="team" element={<TeamAdmin />} />
              <Route path="blog" element={<BlogAdmin />} />
              <Route path="categories" element={<CategoryAdmin />} />
              <Route path="testimonials" element={<TestimonialAdmin />} />
              <Route path="contacts" element={<Contacts />} />
              <Route path="visitors" element={<VisitorAdmin />} />
            </Route>
          </Route>
          
          {/* 404 Route */}
          <Route path="*" element={
            <>
              <Header />
              <main>
                <NotFound />
              </main>
              <Footer />
            </>
          } />
        </Routes>
        
        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1e293b',
              color: '#f8fafc',
              border: '1px solid #334155',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '500',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#f8fafc',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#f8fafc',
              },
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App; 