import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Plane, ArrowRight, ShieldCheck } from 'lucide-react';
import Button from '@/components/Button.jsx';
import { useAuth } from '@/context/AuthContext.jsx';

const LandingPage = () => {
  const navigate = useNavigate();
  const { isLoggedIn, isAdminLoggedIn } = useAuth();

  useEffect(() => {
    if (isAdminLoggedIn) {
      navigate('/admin/dashboard');
    } else if (isLoggedIn) {
      navigate('/home');
    }
  }, [isLoggedIn, isAdminLoggedIn, navigate]);

  return (
    <>
      <Helmet>
        <title>Welcome to SkyLine Airways</title>
        <meta name="description" content="Join SkyLine Airways. Login or register to book your next adventure." />
      </Helmet>
      
      <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05" 
            alt="Clouds from airplane" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
        </div>

        <div className="relative z-10 container-custom px-4 py-20 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center space-x-3 mb-12"
          >
            <div className="bg-white text-primary p-3 rounded-2xl shadow-xl">
              <Plane className="w-8 h-8" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">SkyLine Airways</h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 md:p-12 rounded-3xl shadow-2xl max-w-2xl w-full text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6" style={{letterSpacing: '-0.02em'}}>
              Where will you fly next?
            </h2>
            <p className="text-white/90 text-lg mb-10 leading-relaxed max-w-lg mx-auto">
              Experience world-class comfort and unbeatable prices. Join our network of travelers and start your journey today.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
              <Link to="/login" className="w-full">
                <Button variant="primary" size="lg" className="w-full h-14 text-lg font-semibold bg-white text-primary hover:bg-white/90">
                  Login
                </Button>
              </Link>
              <Link to="/register" className="w-full">
                <Button variant="primary" size="lg" className="w-full h-14 text-lg font-semibold bg-secondary hover:bg-secondary/90 text-white border-0">
                  Register
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-16"
          >
            <Link to="/admin/login" className="flex items-center space-x-2 text-white/60 hover:text-white transition-colors text-sm font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Access</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default LandingPage;