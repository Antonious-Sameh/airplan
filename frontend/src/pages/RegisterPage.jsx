import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Plane, Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';
import Input from '@/components/Input.jsx';
import Button from '@/components/Button.jsx';
import Toast from '@/components/Toast.jsx';
import { useAuth } from '@/context/AuthContext.jsx';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', confirmPassword: '', phone: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim() || formData.fullName.length < 2) newErrors.fullName = 'Full name must be at least 2 characters';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Please enter a valid email address';
    if (!formData.password || formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\+?[\d\s-]{8,}$/.test(formData.phone)) newErrors.phone = 'Please enter a valid phone number';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      await register(formData.fullName, formData.email, formData.password, formData.phone);
      toast.success('Registration successful! Please log in.');
      navigate('/login');
    } catch (error) {
      toast.error(error.message || 'Failed to register');
      setErrors({ submit: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Register - SkyLine Airways</title>
      </Helmet>
      <Toast />
      
      <div className="min-h-screen flex flex-col md:flex-row bg-background">
        <div className="hidden md:flex md:w-1/2 relative bg-secondary items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c" 
              alt="Dubai skyline" 
              className="w-full h-full object-cover opacity-40 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary/80" />
          </div>
          <div className="relative z-10 text-white p-12 max-w-xl">
            <Link to="/" className="flex items-center space-x-3 mb-12 hover:opacity-80 transition-opacity">
              <Plane className="w-8 h-8 text-white" />
              <span className="text-3xl font-bold">SkyLine Airways</span>
            </Link>
            <h1 className="text-5xl font-bold mb-6 leading-tight">Start your journey.</h1>
            <p className="text-white/90 text-lg leading-relaxed">
              Create an account to unlock exclusive fares, speed through checkout, and track all your global adventures in one place.
            </p>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 bg-background">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            <div className="md:hidden flex items-center space-x-2 text-primary mb-12">
              <Plane className="w-8 h-8" />
              <span className="text-2xl font-bold">SkyLine Airways</span>
            </div>

            <div className="mb-10">
              <h2 className="text-3xl font-bold text-foreground mb-3 tracking-tight">Create account</h2>
              <p className="text-muted-foreground text-lg">Enter your details to register</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {errors.submit && (
                <div className="p-4 bg-destructive/10 text-destructive rounded-xl text-sm font-medium border border-destructive/20">
                  {errors.submit}
                </div>
              )}

              <div className="relative">
                <User className="absolute left-4 top-[38px] -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
                <Input
                  label="Full name"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  error={errors.fullName}
                  placeholder="Maya Chen"
                  className="pl-12 bg-muted/50 border-transparent focus:bg-background"
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-4 top-[38px] -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
                <Input
                  label="Email address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  placeholder="name@example.com"
                  className="pl-12 bg-muted/50 border-transparent focus:bg-background"
                />
              </div>

              <div className="relative">
                <Phone className="absolute left-4 top-[38px] -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
                <Input
                  label="Phone number"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  error={errors.phone}
                  placeholder="+1 555-0123"
                  className="pl-12 bg-muted/50 border-transparent focus:bg-background"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="relative">
                  <Lock className="absolute left-4 top-[38px] -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
                  <Input
                    label="Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}
                    placeholder="••••••••"
                    className="pl-12 bg-muted/50 border-transparent focus:bg-background"
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute left-4 top-[38px] -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
                  <Input
                    label="Confirm"
                    name="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    error={errors.confirmPassword}
                    placeholder="••••••••"
                    className="pl-12 bg-muted/50 border-transparent focus:bg-background"
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                variant="primary" 
                size="lg" 
                className="w-full flex items-center justify-center space-x-2 mt-6"
                disabled={isLoading}
              >
                <span>{isLoading ? 'Creating account...' : 'Register'}</span>
                {!isLoading && <ArrowRight className="w-5 h-5" />}
              </Button>
            </form>

            <div className="mt-10 text-center">
              <p className="text-muted-foreground">
                Already have an account?{' '}
                <Link to="/login" className="text-secondary font-semibold hover:underline">
                  Login here
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;