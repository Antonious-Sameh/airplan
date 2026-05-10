import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, CheckCircle, Clock, XCircle, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar.jsx';
import Footer from '@/components/Footer.jsx';
import Card from '@/components/Card.jsx';
import SectionTitle from '@/components/SectionTitle.jsx';
import Button from '@/components/Button.jsx';
import { useAuth } from '@/context/AuthContext.jsx';

const MyBookingsPage = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const { user } = useAuth();
  
  useEffect(() => {
    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    // Use user.email to filter
    const userSpecificBookings = allBookings.filter(
      booking => booking.email === user?.email
    );
    // Sort by date descending
    userSpecificBookings.sort((a, b) => new Date(b.date) - new Date(a.date));
    setBookings(userSpecificBookings);
  }, [user]);
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800 border border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border border-red-200';
      default: return 'bg-muted text-foreground border border-border';
    }
  };
  
  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="w-4 h-4 shrink-0" />;
      case 'pending': return <Clock className="w-4 h-4 shrink-0" />;
      case 'cancelled': return <XCircle className="w-4 h-4 shrink-0" />;
      default: return null;
    }
  };

  const handleCancelBooking = (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
      const updatedBookings = allBookings.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b);
      localStorage.setItem('bookings', JSON.stringify(updatedBookings));
      
      setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b));
      toast.success("Booking cancelled successfully.");
    }
  };
  
  return (
    <>
      <Helmet>
        <title>My Bookings - SkyLine Airways</title>
      </Helmet>
      
      <Navbar />
      
      <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 min-h-[100dvh] bg-muted/30">
        <div className="container-custom max-w-5xl">
          <div className="mb-6 sm:mb-8">
            <Button variant="ghost" className="pl-0 text-muted-foreground hover:text-foreground hover:bg-transparent" onClick={() => navigate('/home')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>

          <SectionTitle
            title="My Bookings"
            subtitle="Manage your upcoming travels and review your past journeys."
            align="left"
            className="mb-8 sm:mb-10"
          />
          
          {bookings.length === 0 ? (
            <Card variant="outline" className="text-center py-16 sm:py-24 border-dashed border-2">
              <Calendar className="w-12 h-12 sm:w-16 sm:h-16 text-muted-foreground/40 mx-auto mb-4 sm:mb-6" />
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 tracking-tight">No bookings yet</h3>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-md mx-auto">You haven't made any flight reservations. Start exploring flights and book your next adventure.</p>
              <Button onClick={() => navigate('/flights')} variant="primary" size="lg" className="w-full sm:w-auto">Browse Flights</Button>
            </Card>
          ) : (
            <div className="space-y-4 sm:space-y-6">
              {bookings.map((booking) => (
                <Card key={booking.id} variant="elevated" className="overflow-hidden p-0 border-border/40 hover:border-border transition-colors">
                  <div className="p-5 sm:p-6 lg:p-8">
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-start md:items-center justify-between mb-6 gap-4 border-b border-border pb-6">
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-muted-foreground mb-2 uppercase tracking-wider">Booking ID: {booking.id}</p>
                        <div className="flex items-center space-x-3">
                          <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-primary shrink-0" />
                          <h3 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">{booking.route}</h3>
                        </div>
                      </div>
                      <div className={`inline-flex items-center w-fit space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider ${getStatusColor(booking.status)}`}>
                        {getStatusIcon(booking.status)}
                        <span>{booking.status}</span>
                      </div>
                    </div>
                    
                    {/* Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6">
                      <div className="bg-muted/40 p-4 rounded-xl">
                        <p className="text-xs sm:text-sm text-muted-foreground font-medium mb-1.5">Date</p>
                        <p className="text-base sm:text-lg font-bold text-foreground flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-primary shrink-0" />
                          {new Date(booking.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                      <div className="bg-muted/40 p-4 rounded-xl">
                        <p className="text-xs sm:text-sm text-muted-foreground font-medium mb-1.5">Passengers</p>
                        <p className="text-base sm:text-lg font-bold text-foreground flex items-center">
                          <Users className="w-4 h-4 mr-2 text-primary shrink-0" />
                          {booking.seats} {booking.seats === 1 ? 'Seat' : 'Seats'}
                        </p>
                      </div>
                      <div className="bg-muted/40 p-4 rounded-xl sm:col-span-2 md:col-span-1">
                        <p className="text-xs sm:text-sm text-muted-foreground font-medium mb-1.5">Passenger Name</p>
                        <p className="text-base sm:text-lg font-bold text-foreground truncate">{booking.passengerName}</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row justify-end pt-2">
                      {booking.status !== 'cancelled' && (
                        <Button 
                          variant="outline" 
                          className="w-full sm:w-auto text-destructive border-destructive/30 hover:bg-destructive hover:text-white"
                          onClick={() => handleCancelBooking(booking.id)}
                        >
                          Cancel Booking
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default MyBookingsPage;