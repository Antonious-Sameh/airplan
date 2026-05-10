import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Plane, Mail, Lock, ArrowRight } from 'lucide-react';
import Input from '@/components/Input.jsx';
import Button from '@/components/Button.jsx';
import { useAuth } from '@/context/AuthContext.jsx';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const from = location.state?.from?.pathname;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Please enter a valid email address';
    if (!formData.password) newErrors.password = 'Password is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      const result = await login(formData.email, formData.password);
      
      if (result.isNew) {
        toast.success('Account created and logged in successfully!');
      } else {
        toast.success(`Welcome back, ${result.role === 'admin' ? 'Admin' : 'Traveler'}!`);
      }

      if (result.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate(from || '/home', { replace: true });
      }
    } catch (error) {
      toast.error(error.message || 'Authentication failed');
      setErrors({ submit: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Sign In or Register - SkyLine Airways</title>
      </Helmet>
      
      <div className="min-h-[100dvh] flex flex-col lg:flex-row bg-background">
        {/* Left Side - Image/Branding (Hidden on smaller screens) */}
        <div className="hidden lg:flex lg:w-1/2 relative bg-primary items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1542296332-2e4473faf563" 
              alt="Airplane flying" 
              className="w-full h-full object-cover opacity-40 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary" />
          </div>
          <div className="relative z-10 text-white p-12 lg:p-20 max-w-xl">
            <Link to="/" className="flex items-center space-x-3 mb-12 hover:opacity-80 transition-opacity w-fit">
              <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md">
                <Plane className="w-8 h-8 text-secondary" />
              </div>
              <span className="text-3xl font-bold tracking-tight">SkyLine Airways</span>
            </Link>
            <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 leading-tight tracking-tight" style={{letterSpacing: '-0.02em'}}>
              Your journey begins here.
            </h1>
            <p className="text-white/80 text-lg lg:text-xl leading-relaxed">
              Sign in to manage your bookings, discover exclusive offers, or automatically create a new account to join our global network.
            </p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 bg-background min-h-[100dvh] lg:min-h-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md mx-auto"
          >
            {/* Mobile Header */}
            <div className="lg:hidden flex flex-col items-center text-center mb-12">
              <Link to="/" className="flex items-center justify-center space-x-2 text-primary mb-6">
                <div className="bg-primary/10 p-2.5 rounded-xl">
                  <Plane className="w-8 h-8" />
                </div>
              </Link>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">Welcome Aboard</h1>
            </div>

            <div className="mb-8 lg:mb-10 text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 sm:mb-3 tracking-tight hidden lg:block">Sign In / Register</h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                Enter your details below. New accounts are created automatically.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              {errors.submit && (
                <div className="p-4 bg-destructive/10 text-destructive rounded-xl text-sm font-medium border border-destructive/20 flex items-center justify-center">
                  {errors.submit}
                </div>
              )}

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10 pointer-events-none" />
                <Input
                  label="Email address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  placeholder="name@example.com"
                  className="pl-12 bg-muted/50 border-transparent focus:bg-background h-12 sm:h-14"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10 pointer-events-none" />
                <Input
                  label="Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  error={errors.password}
                  placeholder="••••••••"
                  className="pl-12 bg-muted/50 border-transparent focus:bg-background h-12 sm:h-14"
                />
              </div>

              <Button 
                type="submit" 
                variant="primary" 
                size="lg" 
                className="w-full flex items-center justify-center space-x-2 mt-4 sm:mt-6 h-12 sm:h-14"
                disabled={isLoading}
              >
                <span className="font-semibold text-base sm:text-lg">{isLoading ? 'Authenticating...' : 'Continue'}</span>
                {!isLoading && <ArrowRight className="w-5 h-5 ml-2" />}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;