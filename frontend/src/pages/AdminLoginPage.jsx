import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import Input from '@/components/Input.jsx';
import Button from '@/components/Button.jsx';
import { useAuth } from '@/context/AuthContext.jsx';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const { adminLogin } = useAuth();
  
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields');
      return;
    }

    console.log('Form submission values:', { 
      email: formData.email, 
      password: formData.password 
    });
    
    setIsLoading(true);
    try {
      const result = await adminLogin(formData.email, formData.password);
      console.log('Login result:', result);

      if (result.success) {
        toast.success('Admin login successful');
        navigate('/admin/dashboard');
      } else {
        toast.error(result.error || 'Invalid email or password');
      }
    } catch (err) {
      toast.error('An unexpected error occurred');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Admin Portal - SkyLine Airways</title>
      </Helmet>
      
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-slate-950 to-slate-950"></div>
        
        <div className="w-full max-w-md relative z-10">
          <Link to="/" className="inline-flex items-center space-x-2 text-white/60 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl shadow-black/50"
          >
            <div className="flex flex-col items-center mb-10 text-center">
              <div className="bg-primary/20 text-secondary p-4 rounded-2xl mb-4">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">Admin Portal</h1>
              <p className="text-slate-400">Secure access for authorized personnel</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <div className="relative">
                  <Mail className="absolute left-4 top-[38px] -translate-y-1/2 w-5 h-5 text-slate-500 z-10" />
                  <Input
                    label="Admin Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="ereeny11@gmail.com"
                    className="pl-12 bg-slate-950 border-slate-800 text-white focus:bg-slate-900 focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="relative">
                  <Lock className="absolute left-4 top-[38px] -translate-y-1/2 w-5 h-5 text-slate-500 z-10" />
                  <Input
                    label="Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="pl-12 bg-slate-950 border-slate-800 text-white focus:bg-slate-900 focus:border-primary"
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                variant="primary" 
                size="lg" 
                className="w-full flex items-center justify-center space-x-2 mt-8"
                disabled={isLoading}
              >
                <span>{isLoading ? 'Authenticating...' : 'Secure Login'}</span>
                {!isLoading && <ArrowRight className="w-5 h-5" />}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default AdminLoginPage;