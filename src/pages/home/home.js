import React, { useState } from 'react';
import {
  HeartPulse,
  BookMarked,
  Siren,
  Workflow,
  ShieldCheck,
  Lock,
  FileCheck2,
  Blocks,
  Goal,
  LoaderCircle, // Added for loading spinner
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom'; // Added useNavigate
import axios from 'axios'; // Added axios
// import dotenv from 'dotenv';
// dotenv.config(); 
// --- Configuration ---
const Api =  process.env.REACT_APP_API_URL;


const ProfessionalHomepage = () => {
  const navigate = useNavigate(); // Hook for navigation

  // State for the login form
  const [credentials, setCredentials] = useState({
    userID: '',
    password: '',
  });
  
  // State for loading and error messages
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');


  // Handler for form input changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    setCredentials(prevState => ({
      ...prevState,
      [id]: value
    }));
  };

  // --- UPDATED SUBMIT HANDLER ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true); // Start loading
    setError(''); // Clear previous errors

    try {
      const response = await axios.post(`${Api}/loginAdminScndjhb`, {
        userId: credentials.userID,
        password: credentials.password,
      });
      console.log(response);

      // Assuming the backend sends a token on successful login
      if (response.data && response.data.token) {
        // Store the token for future requests (e.g., in localStorage)
        localStorage.setItem('authToken', response.data.token);
        
        // Redirect based on role from backend, or to a default dashboard
        const userRole = response.data.user.role; // Assuming backend sends a role
        if (userRole === 'Doctor') {
            navigate('/doctor');
        } else if (userRole === 'Compounder') {
            navigate('/compounder');
        }else if (userRole === 'Dispenser') {
            navigate('/dispenser');
        }else if (userRole === 'Laboratorian') {
            navigate('/lab');
        } else {
            navigate('/'); // Fallback dashboard
        }

      } else {
        setError('Login failed: Invalid response from server.');
      }

    } catch (err) {
      // Handle login errors (e.g., 401 Unauthorized, 500 Server Error)
      if (err.response && err.response.data && err.response.data.message) {
        // Use a specific error message from the backend if available
        setError(err.response.data.message);
      } else {
        // Generic error message for network issues or other problems
        setError('Login failed. Please check your credentials and try again.');
      }
      console.error('Login error:', err);
    } finally {
      setIsLoading(false); // Stop loading regardless of outcome
    }
  };


  // Inline styles for the hero background image
  const heroStyle = {
    backgroundImage: "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop')",
  };

  return (
    <div className="bg-gray-100 text-gray-800">
      {/* Global styles for smooth scrolling and custom CSS */}
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        body {
          font-family: 'Poppins', sans-serif;
        }
        .section-title {
          @apply text-4xl font-extrabold text-center text-gray-800 mb-4;
        }
        .section-subtitle {
          @apply text-gray-600 text-center max-w-2xl mx-auto mb-12;
        }
        .title-accent {
          @apply w-24 h-1 bg-blue-600 mx-auto mb-10 rounded;
        }
      `}</style>
    
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
          <a href="#home" className="flex items-center space-x-3">
            <HeartPulse className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-800">Arogya Connect</h1>
              <p className="text-xs text-blue-600 font-semibold">For Healthcare Professionals</p>
            </div>
          </a>
          <div className="hidden md:flex items-center space-x-8 text-sm">
            <a href="#features" className="text-gray-600 font-medium hover:text-blue-600">Platform Features</a>
            <a href="#security" className="text-gray-600 font-medium hover:text-blue-600">Security</a>
            <Link to="/admin-login" className="border border-blue-600 text-blue-600 font-semibold px-5 py-2 rounded-lg hover:bg-blue-50 transition-colors text-sm">
              Admin Login
            </Link>
          </div>
          
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative h-[50vh] bg-blue-600 text-white">
          <div className="absolute inset-0 bg-cover bg-center opacity-10" style={heroStyle}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center max-w-3xl px-4">
              <h2 className="text-4xl md:text-5xl font-extrabold">The Unified Platform for Migrant Healthcare Management</h2>
              <p className="mt-4 text-lg text-blue-200">Secure, Interoperable, and Intelligent. Built for the front lines of public health.</p>
            </div>
          </div>
        </section>

        {/* Portal Access Section */}
        <section id="portals" className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <h3 className="section-title">Professional Portal Access</h3>
            <div className="title-accent"></div>
            <p className="section-subtitle">Enter your credentials to access your designated dashboard. All access is logged and audited for security.</p>
            <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="hidden md:block">
                <img src="https://placehold.co/600x700/EBF8FF/3B82F6?text=Secure+Login" alt="Secure Login Illustration" className="rounded-lg"/>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-gray-800 mb-2">Doctor, Worker & Staff Login</h4>
                <p className="text-sm text-gray-500 mb-6">Welcome back. Please sign in to continue.</p>
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="userID" className="block text-sm font-medium text-gray-700 mb-1">User ID / Official ID</label>
                    <input type="text" id="userID" value={credentials.userID} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" required />
                  </div>
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-1">
                      <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                    </div>
                    <input type="password" id="password" value={credentials.password} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" required />
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center disabled:bg-blue-400"
                    disabled={isLoading}
                  >
                    {isLoading ? <LoaderCircle className="animate-spin" /> : 'Login'}
                  </button>
                  {/* Error Message Display */}
                  {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Platform Features Section */}
        <section id="features" className="py-20">
          <div className="container mx-auto px-6">
            <h3 className="section-title">A Platform Built for Efficiency and Impact</h3>
            <div className="title-accent"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              <FeatureCard icon={<BookMarked />} title="Unified Patient Records" description="Instant access to a patient's complete, longitudinal health history, reducing errors and repeated tests." />
              <FeatureCard icon={<Siren />} title="AI-Powered Surveillance" description="Receive real-time outbreak alerts and analyze disease trends with our powerful ML-driven dashboards." />
              <FeatureCard icon={<Workflow />} title="Streamlined Workflows" description="From patient registration to prescription fulfillment, our portals are designed for maximum efficiency." />
              <FeatureCard icon={<ShieldCheck />} title="Secure & Compliant" description="Built on the FHIR standard and fully compliant with the DPDP Act for data protection." />
            </div>
          </div>
        </section>
        
        {/* Security Section */}
        <section id="security" className="py-20 bg-white">
          <div className="container mx-auto px-6 text-center">
            <h3 className="section-title">Our Commitment to Security & Compliance</h3>
            <div className="title-accent"></div>
            <p className="section-subtitle">We prioritize data security to build trust with both our healthcare partners and the communities we serve.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              <SecurityPillar icon={<Lock />} title="End-to-End Encryption" description="All data is protected with industry-standard encryption protocols." />
              <SecurityPillar icon={<FileCheck2 />} title="DPDP Act Aligned" description="Built on a foundation of explicit, informed, and revocable consent." />
              <SecurityPillar icon={<Blocks />} title="Interoperable by Design" description="Using the HL7 FHIR standard ensures your data is structured and secure." />
              <SecurityPillar icon={<Goal />} title="SDG Focused" description="Our solution directly supports SDGs 3, 10, & 16 for a sustainable future." />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-gray-800 text-white">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4"><HeartPulse className="h-8 w-8 text-blue-500" /><h4 className="font-bold text-lg">Arogya Connect</h4></div>
              <p className="text-gray-400 text-sm">Empowering healthcare professionals to build a healthier India.</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="text-gray-400 hover:text-white">Features</a></li>
                <li><a href="#security" className="text-gray-400 hover:text-white">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Support & Contact</h4>
              <p className="text-gray-400 text-sm">For institutional inquiries:</p>
              <p className="text-gray-400 text-sm mt-2">Email: partners@arogyaconnect.in</p>
              <p className="text-gray-400 text-sm">Helpline: 1800-456-7890</p>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} Arogya Connect Initiative. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Sub-components for cleaner code
const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-lg shadow-md">
    <div className="flex items-center space-x-3 mb-3">
      {React.cloneElement(icon, { className: "h-6 w-6 text-blue-600" })}
      <h4 className="text-lg font-semibold">{title}</h4>
    </div>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
);

const SecurityPillar = ({ icon, title, description }) => (
  <div className="text-center p-6">
    {React.cloneElement(icon, { className: "h-12 w-12 text-blue-600 mx-auto mb-4" })}
    <h4 className="text-xl font-semibold">{title}</h4>
    <p className="mt-2 text-gray-600">{description}</p>
  </div>
);


export default ProfessionalHomepage;