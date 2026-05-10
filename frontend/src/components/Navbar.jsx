import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Plane, User, LogOut, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils.js';
import { useAuth } from '@/context/AuthContext.jsx';
import Button from '@/components/Button.jsx';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, isAdmin, isUser, user, logout } = useAuth();
  
  const isLandingOrHome = location.pathname === '/' || location.pathname === '/home';
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsOpen(false);
  };

  const renderNavLinks = () => {
    if (isAdmin) {
      return (
        <Link
          to="/admin/dashboard"
          onClick={() => setIsOpen(false)}
          className={cn('font-medium transition-colors hover:text-primary block py-2 md:py-0',
            isLandingOrHome && !isScrolled ? 'md:text-white/90 md:hover:text-white' : 'text-foreground'
          )}
        >
          Admin Dashboard
        </Link>
      );
    }
    
    return (
      <>
        <Link to={isLoggedIn ? '/home' : '/'} onClick={() => setIsOpen(false)} className={cn('font-medium transition-colors hover:text-primary block py-2 md:py-0', isLandingOrHome && !isScrolled ? 'md:text-white/90 md:hover:text-white' : 'text-foreground')}>Home</Link>
        <Link to="/flights" onClick={() => setIsOpen(false)} className={cn('font-medium transition-colors hover:text-primary block py-2 md:py-0', isLandingOrHome && !isScrolled ? 'md:text-white/90 md:hover:text-white' : 'text-foreground')}>Flights</Link>
        {isUser && (
          <Link to="/my-bookings" onClick={() => setIsOpen(false)} className={cn('font-medium transition-colors hover:text-primary block py-2 md:py-0', isLandingOrHome && !isScrolled ? 'md:text-white/90 md:hover:text-white' : 'text-foreground')}>My Bookings</Link>
        )}
      </>
    );
  };
  
  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isLandingOrHome && !isScrolled
          ? 'bg-transparent py-4'
          : 'bg-white/95 backdrop-blur-md shadow-sm py-3'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to={isLoggedIn ? (isAdmin ? "/admin/dashboard" : "/home") : "/"} className="flex items-center space-x-2 z-50">
            <div className="bg-primary text-primary-foreground p-2 rounded-xl shadow-sm">
              <Plane className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <span className={cn(
              'text-lg sm:text-xl font-bold tracking-tight transition-colors',
              isLandingOrHome && !isScrolled && !isOpen ? 'text-white' : 'text-primary'
            )}>
              SkyLine Airways
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              {renderNavLinks()}
            </div>

            <div className="flex items-center space-x-4 ml-4 border-l border-border/30 pl-6">
              {isLoggedIn ? (
                <div className="flex items-center space-x-4">
                  <div className={cn("flex items-center space-x-2 text-sm font-medium", isLandingOrHome && !isScrolled ? "text-white" : "text-foreground")}>
                    {isAdmin ? <ShieldAlert className="w-4 h-4 text-secondary" /> : <User className="w-4 h-4" />}
                    <span className="hidden lg:inline-block truncate max-w-[120px]">{user?.fullName}</span>
                  </div>
                  <Button variant={isLandingOrHome && !isScrolled ? "secondary" : "outline"} size="sm" onClick={handleLogout} className="flex items-center space-x-2">
                    <LogOut className="w-4 h-4 hidden lg:block" />
                    <span>Logout</span>
                  </Button>
                </div>
              ) : (
                <Link to="/login">
                  <Button variant={isLandingOrHome && !isScrolled ? "secondary" : "primary"}>
                    Login / Register
                  </Button>
                </Link>
              )}
            </div>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              'md:hidden p-2 rounded-lg transition-colors z-50',
              isLandingOrHome && !isScrolled && !isOpen ? 'text-white hover:bg-white/10' : 'text-foreground hover:bg-muted'
            )}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation Drawer */}
      <div 
        className={cn(
          "fixed inset-0 bg-background z-40 transition-transform duration-300 ease-in-out transform md:hidden pt-24 px-6",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="flex flex-col space-y-4 text-lg">
            {renderNavLinks()}
          </div>
          
          <div className="mt-auto pb-10 border-t border-border pt-6">
            {isLoggedIn ? (
              <div className="space-y-4">
                <div className="px-2 py-3 bg-muted rounded-xl flex items-center space-x-3">
                  {isAdmin ? <ShieldAlert className="w-5 h-5 text-primary" /> : <User className="w-5 h-5 text-primary" />}
                  <div>
                    <p className="text-sm text-muted-foreground">{isAdmin ? 'Admin Portal' : 'Signed in as'}</p>
                    <p className="font-medium text-foreground">{user?.fullName}</p>
                  </div>
                </div>
                <button onClick={handleLogout} className="w-full text-left px-4 py-4 rounded-xl font-medium text-destructive bg-destructive/10 hover:bg-destructive/20 transition-all duration-200 flex items-center justify-center space-x-2">
                  <LogOut className="w-5 h-5" />
                  <span>Logout securely</span>
                </button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setIsOpen(false)}>
                <Button variant="primary" size="lg" className="w-full">Sign In / Register</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;