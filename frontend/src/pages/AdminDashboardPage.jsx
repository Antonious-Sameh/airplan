import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, Link } from 'react-router-dom';
import { Plane, Users, Calendar, DollarSign, Plus, Edit2, Trash2, MapPin } from 'lucide-react';
import AdminSidebar from '@/components/AdminSidebar.jsx';
import Card from '@/components/Card.jsx';
import SectionTitle from '@/components/SectionTitle.jsx';
import Button from '@/components/Button.jsx';
import { toast } from 'sonner';

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [flights, setFlights] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  
  useEffect(() => {
    setFlights(JSON.parse(localStorage.getItem('flights') || '[]'));
    setBookings(JSON.parse(localStorage.getItem('bookings') || '[]'));
    setUsers(JSON.parse(localStorage.getItem('skylineUsers') || '[]'));
  }, []);
  
  const totalRevenue = bookings.reduce((sum, booking) => {
    const flight = flights.find(f => f.id === booking.flightId);
    return sum + (flight ? flight.price * booking.seats : 0);
  }, 0);
  
  const stats = [
    { title: 'Total Flights', value: flights.length, icon: Plane, color: 'bg-primary/10 text-primary' },
    { title: 'Total Bookings', value: bookings.length, icon: Calendar, color: 'bg-secondary/10 text-secondary' },
    { title: 'Registered Users', value: users.length, icon: Users, color: 'bg-emerald-500/10 text-emerald-600' },
    { title: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'bg-amber-500/10 text-amber-600' }
  ];

  const handleDeleteFlight = (id) => {
    if (window.confirm('Are you sure you want to delete this flight? This action cannot be undone.')) {
      const updated = flights.filter(f => f.id !== id);
      setFlights(updated);
      localStorage.setItem('flights', JSON.stringify(updated));
      toast.success('Flight deleted successfully');
    }
  };

  const handleBookingStatusChange = (bookingId, newStatus) => {
    const updated = bookings.map(b => b.id === bookingId ? { ...b, status: newStatus } : b);
    setBookings(updated);
    localStorage.setItem('bookings', JSON.stringify(updated));
    toast.success(`Booking status updated to ${newStatus}`);
  };
  
  return (
    <>
      <Helmet>
        <title>Admin Dashboard - SkyLine Airways</title>
      </Helmet>
      
      <AdminSidebar />
      
      <div className="lg:ml-72 min-h-[100dvh] bg-muted/30 pt-20 lg:pt-0">
        <div className="p-4 sm:p-6 md:p-8 lg:p-10 max-w-7xl mx-auto space-y-10 sm:space-y-12">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionTitle
              title="Dashboard Overview"
              subtitle="Manage your flights, bookings, and monitor performance."
              align="left"
              className="mb-0"
            />
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} variant="elevated" className="border-none p-5 sm:p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">{stat.title}</p>
                    <p className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight" style={{letterSpacing: '-0.02em'}}>{stat.value}</p>
                  </div>
                  <div className={`p-3.5 sm:p-4 rounded-2xl ${stat.color}`}>
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                </Card>
              );
            })}
          </div>
          
          {/* Flights Management */}
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">Flights Management</h2>
              <Link to="/admin/add-flight" className="w-full sm:w-auto">
                <Button variant="primary" className="w-full sm:w-auto flex items-center justify-center space-x-2">
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Add New Flight</span>
                </Button>
              </Link>
            </div>
            
            {/* Desktop Table View / Mobile Cards View for Flights */}
            <div className="w-full">
              {/* Desktop Header */}
              <div className="hidden md:grid grid-cols-6 gap-4 bg-card border border-border rounded-t-2xl p-4 sm:p-5 font-semibold text-muted-foreground text-sm uppercase tracking-wider">
                <div>Airline</div>
                <div className="col-span-2">Route</div>
                <div>Date & Time</div>
                <div>Price / Seats</div>
                <div className="text-right">Actions</div>
              </div>

              {/* Data Rows */}
              <div className="space-y-4 md:space-y-0 md:bg-card md:border-x md:border-b md:border-border md:rounded-b-2xl md:overflow-hidden md:divide-y md:divide-border">
                {flights.map((flight) => (
                  <div key={flight.id} className="bg-card md:bg-transparent border border-border md:border-none rounded-2xl md:rounded-none p-5 md:p-0 grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-4 md:items-center hover:bg-muted/50 transition-colors">
                    
                    {/* Mobile: Airline header + content, Desktop: just content */}
                    <div className="md:p-4 flex flex-col md:block">
                      <span className="md:hidden text-xs text-muted-foreground uppercase font-bold mb-1">Airline</span>
                      <span className="font-bold md:font-medium text-foreground text-lg md:text-base">{flight.airline}</span>
                    </div>

                    {/* Route */}
                    <div className="md:col-span-2 md:p-4 flex flex-col md:block">
                      <span className="md:hidden text-xs text-muted-foreground uppercase font-bold mb-1">Route</span>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{flight.from}</span>
                        <Plane className="w-4 h-4 text-primary shrink-0" />
                        <span className="font-medium">{flight.to}</span>
                      </div>
                    </div>

                    {/* Date & Time */}
                    <div className="md:p-4 flex flex-col md:block">
                      <span className="md:hidden text-xs text-muted-foreground uppercase font-bold mb-1">Schedule</span>
                      <span className="font-medium">{new Date(flight.date).toLocaleDateString('en-US', {month: 'short', day: 'numeric'})}</span>
                      <span className="text-muted-foreground ml-2 md:ml-0 md:block text-sm">{flight.time}</span>
                    </div>

                    {/* Price & Seats */}
                    <div className="md:p-4 flex flex-col md:block">
                      <span className="md:hidden text-xs text-muted-foreground uppercase font-bold mb-1">Details</span>
                      <span className="font-bold text-primary">${Number(flight.price).toFixed(2)}</span>
                      <span className="text-muted-foreground ml-2 md:ml-0 md:block text-sm">{flight.seats} seats</span>
                    </div>

                    {/* Actions */}
                    <div className="md:p-4 flex md:justify-end items-center space-x-3 pt-4 md:pt-0 border-t border-border md:border-none mt-2 md:mt-0">
                      <button onClick={() => navigate(`/admin/add-flight?edit=${flight.id}`)} className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-3 py-2 text-sm md:p-2 text-foreground md:text-slate-500 bg-muted md:bg-transparent hover:text-primary hover:bg-primary/10 rounded-xl transition-colors font-medium" aria-label="Edit">
                        <Edit2 className="w-4 h-4" />
                        <span className="md:hidden">Edit</span>
                      </button>
                      <button onClick={() => handleDeleteFlight(flight.id)} className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-3 py-2 text-sm md:p-2 text-destructive md:text-slate-500 bg-destructive/10 md:bg-transparent hover:text-destructive hover:bg-destructive/10 rounded-xl transition-colors font-medium" aria-label="Delete">
                        <Trash2 className="w-4 h-4" />
                        <span className="md:hidden">Delete</span>
                      </button>
                    </div>

                  </div>
                ))}

                {flights.length === 0 && (
                  <div className="p-8 text-center text-muted-foreground bg-card md:bg-transparent rounded-2xl md:rounded-none border border-border md:border-none">
                    No flights found. Add one to get started.
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Recent Bookings */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 tracking-tight">Recent Bookings</h2>
            
            {/* Desktop Table View / Mobile Cards View for Bookings */}
            <div className="w-full">
              {/* Desktop Header */}
              <div className="hidden md:grid grid-cols-5 gap-4 bg-card border border-border rounded-t-2xl p-4 sm:p-5 font-semibold text-muted-foreground text-sm uppercase tracking-wider">
                <div>Passenger</div>
                <div>Route</div>
                <div>Date</div>
                <div>Seats</div>
                <div>Status</div>
              </div>

              {/* Data Rows */}
              <div className="space-y-4 md:space-y-0 md:bg-card md:border-x md:border-b md:border-border md:rounded-b-2xl md:overflow-hidden md:divide-y md:divide-border">
                {bookings.map((booking) => (
                  <div key={booking.id} className="bg-card md:bg-transparent border border-border md:border-none rounded-2xl md:rounded-none p-5 md:p-0 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 md:gap-4 md:items-center hover:bg-muted/50 transition-colors">
                    
                    {/* Passenger */}
                    <div className="md:p-4 sm:col-span-2 md:col-span-1 flex flex-col md:block">
                      <span className="md:hidden text-xs text-muted-foreground uppercase font-bold mb-1">Passenger</span>
                      <p className="font-bold md:font-medium text-foreground text-lg md:text-base">{booking.passengerName}</p>
                      <p className="text-sm text-muted-foreground break-all">{booking.email}</p>
                    </div>

                    {/* Route */}
                    <div className="md:p-4 flex flex-col md:block">
                      <span className="md:hidden text-xs text-muted-foreground uppercase font-bold mb-1">Route</span>
                      <div className="flex items-center space-x-2 font-medium">
                        <MapPin className="w-4 h-4 text-primary shrink-0 md:hidden" />
                        <span>{booking.route}</span>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="md:p-4 flex flex-col md:block">
                      <span className="md:hidden text-xs text-muted-foreground uppercase font-bold mb-1">Date</span>
                      <span className="text-foreground md:text-muted-foreground">{new Date(booking.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric'})}</span>
                    </div>

                    {/* Seats */}
                    <div className="md:p-4 flex flex-col md:block">
                      <span className="md:hidden text-xs text-muted-foreground uppercase font-bold mb-1">Seats</span>
                      <span className="font-medium bg-muted w-fit px-3 py-1 rounded-full md:bg-transparent md:p-0">{booking.seats} Passenger(s)</span>
                    </div>

                    {/* Status */}
                    <div className="md:p-4 flex flex-col md:block pt-4 md:pt-0 border-t border-border md:border-none mt-2 md:mt-0 sm:col-span-2 md:col-span-1">
                      <span className="md:hidden text-xs text-muted-foreground uppercase font-bold mb-2">Status</span>
                      <select
                        value={booking.status}
                        onChange={(e) => handleBookingStatusChange(booking.id, e.target.value)}
                        className={`w-full md:w-auto px-4 py-2.5 md:px-3 md:py-1.5 rounded-xl md:rounded-full text-sm font-bold uppercase tracking-wider border outline-none cursor-pointer appearance-none transition-colors text-center md:text-left
                          ${booking.status === 'confirmed' ? 'bg-green-100/50 text-green-700 border-green-200' : ''}
                          ${booking.status === 'pending' ? 'bg-amber-100/50 text-amber-700 border-amber-200' : ''}
                          ${booking.status === 'cancelled' ? 'bg-red-100/50 text-red-700 border-red-200' : ''}
                        `}
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="pending">Pending</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>

                  </div>
                ))}

                {bookings.length === 0 && (
                  <div className="p-8 text-center text-muted-foreground bg-card md:bg-transparent rounded-2xl md:rounded-none border border-border md:border-none">
                    No bookings found.
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default AdminDashboardPage;