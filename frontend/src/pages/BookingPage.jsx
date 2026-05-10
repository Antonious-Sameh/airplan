import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { toast } from 'sonner';
import { Plane, Calendar, Clock, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Toast from '@/components/Toast';
import { fetchFlights, createBooking } from '@/services/api'; // الربط مع الباك إند

const BookingPage = () => {
  const { flightId } = useParams();
  const navigate = useNavigate();
  
  // حالات البيانات (States)
  const [flight, setFlight] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    seats: 1
  });
  const [errors, setErrors] = useState({});

  // جلب بيانات الرحلة من الباك إند عند تحميل الصفحة
  useEffect(() => {
    const getFlightData = async () => {
      try {
        const { data } = await fetchFlights();
        // بنعمل find بالـ _id بتاع مونجو
        const foundFlight = data.find(f => f._id === flightId);
        setFlight(foundFlight);
      } catch (err) {
        console.error("Error fetching flight details:", err);
        toast.error("Failed to load flight details");
      } finally {
        setIsLoading(false);
      }
    };
    getFlightData();
  }, [flightId]);

  // التعامل مع تغيير الإدخال
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  // التحقق من صحة البيانات
  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    
    // التحقق من توافر الكراسي في الباك إند (availableSeats)
    if (formData.seats < 1 || formData.seats > (flight?.availableSeats || 0)) {
      newErrors.seats = `Please select between 1 and ${flight?.availableSeats} seats`;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // إرسال الحجز للباك إند
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const bookingData = {
        flightId: flight._id,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        seats: parseInt(formData.seats)
      };

      await createBooking(bookingData);
      
      toast.success('Booking confirmed successfully in Database');
      
      setTimeout(() => {
        navigate('/my-bookings');
      }, 1500);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Booking failed. Please try again.');
    }
  };

  if (isLoading) {
    return <div className="pt-40 text-center text-xl">Loading Flight Details...</div>;
  }

  if (!flight) {
    return (
      <>
        <Navbar />
        <div className="pt-32 pb-20 min-h-screen bg-background">
          <div className="container-custom text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Flight not found</h2>
            <p className="text-muted-foreground mb-8">The flight you're looking for doesn't exist.</p>
            <Button onClick={() => navigate('/flights')}>Browse flights</Button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const totalPrice = flight.price * formData.seats;

  return (
    <>
      <Helmet>
        <title>{`Book flight to ${flight.to} - SkyLine Airways`}</title>
        <meta name="description" content={`Complete your booking for ${flight.airline} flight from ${flight.from} to ${flight.to}`} />
      </Helmet>
      
      <Toast />
      <Navbar />
      
      <div className="pt-32 pb-20 min-h-screen bg-background">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8" style={{letterSpacing: '-0.02em'}}>
              Complete your booking
            </h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card variant="elevated">
                  <h2 className="text-2xl font-semibold text-foreground mb-6">Passenger details</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                      label="Full name"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      error={errors.fullName}
                      placeholder="Enter your full name"
                      required
                    />
                    
                    <Input
                      label="Email address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      error={errors.email}
                      placeholder="your.email@example.com"
                      required
                    />
                    
                    <Input
                      label="Phone number"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      error={errors.phone}
                      placeholder="+1 555-0123"
                      required
                    />
                    
                    <Input
                      label="Number of seats"
                      name="seats"
                      type="number"
                      min="1"
                      max={flight.availableSeats}
                      value={formData.seats}
                      onChange={handleChange}
                      error={errors.seats}
                      required
                    />
                    
                    <Button type="submit" variant="primary" size="lg" className="w-full">
                      Confirm booking
                    </Button>
                  </form>
                </Card>
              </div>
              
              <div>
                <Card variant="elevated" className="sticky top-24">
                  <h2 className="text-xl font-semibold text-foreground mb-6">Flight details</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Airline</p>
                      <p className="font-semibold text-foreground">{flight.airline}</p>
                    </div>
                    
                    <div className="flex items-center justify-between py-4 border-y border-border">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-foreground">{flight.from}</p>
                        <p className="text-sm text-muted-foreground">{flight.time}</p>
                      </div>
                      
                      <div className="flex-1 mx-4 relative">
                        <div className="border-t-2 border-dashed border-border"></div>
                        <Plane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-primary bg-card" />
                      </div>
                      
                      <div className="text-center">
                        <p className="text-2xl font-bold text-foreground">{flight.to}</p>
                        <p className="text-sm text-muted-foreground">Arrival</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(flight.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {/* لو عندك في الباك إند duration حطه، لو لأ شيله أو سيبه ثابت */}
                      <span>{flight.duration || "2h 30m"}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{formData.seats} {formData.seats === 1 ? 'passenger' : 'passengers'}</span>
                    </div>
                  </div>
                  
                  <div className="border-t border-border pt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-muted-foreground">Price per seat</span>
                      <span className="font-semibold text-foreground">${flight.price.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-muted-foreground">Number of seats</span>
                      <span className="font-semibold text-foreground">{formData.seats}</span>
                    </div>
                    <div className="flex items-center justify-between text-lg font-bold">
                      <span className="text-foreground">Total</span>
                      <span className="text-primary">${totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default BookingPage;