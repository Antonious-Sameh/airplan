import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import AdminSidebar from '@/components/AdminSidebar.jsx';
import Input from '@/components/Input.jsx';
import Button from '@/components/Button.jsx';
import Card from '@/components/Card.jsx';
import SectionTitle from '@/components/SectionTitle.jsx';

const AddFlightPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  
  const [formData, setFormData] = useState({
    airline: '', from: '', to: '', date: '', time: '', price: '', seats: '', duration: ''
  });
  
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editId) {
      const flights = JSON.parse(localStorage.getItem('flights') || '[]');
      const flightToEdit = flights.find(f => f.id === editId);
      if (flightToEdit) {
        setFormData(flightToEdit);
      } else {
        toast.error("Flight not found");
        navigate('/admin/dashboard');
      }
    }
  }, [editId, navigate]);
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };
  
  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      if (key !== 'id' && !String(formData[key]).trim()) {
        newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
      }
    });
    if (formData.price && parseFloat(formData.price) <= 0) newErrors.price = 'Price must be greater than 0';
    if (formData.seats && parseInt(formData.seats) <= 0) newErrors.seats = 'Seats must be greater than 0';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    const flights = JSON.parse(localStorage.getItem('flights') || '[]');
    
    if (editId) {
      const updatedFlights = flights.map(f => f.id === editId ? { ...formData, id: editId } : f);
      localStorage.setItem('flights', JSON.stringify(updatedFlights));
      toast.success('Flight updated successfully');
    } else {
      const newFlight = { ...formData, id: `FL${Date.now()}` };
      localStorage.setItem('flights', JSON.stringify([...flights, newFlight]));
      toast.success('Flight added successfully');
    }
    
    navigate('/admin/dashboard');
  };
  
  return (
    <>
      <Helmet>
        <title>{editId ? 'Edit Flight' : 'Add Flight'} - Admin Portal</title>
      </Helmet>
      
      <AdminSidebar />
      
      <div className="lg:ml-72 min-h-[100dvh] bg-muted/30 pt-20 lg:pt-0">
        <div className="p-4 sm:p-6 md:p-8 lg:p-10 max-w-5xl mx-auto">
          
          <div className="mb-6 lg:mb-8">
             <Button variant="ghost" onClick={() => navigate('/admin/dashboard')} className="pl-0 text-muted-foreground hover:text-foreground hover:bg-transparent flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Dashboard</span>
             </Button>
          </div>

          <SectionTitle
            title={editId ? "Edit Flight" : "Add New Flight"}
            subtitle={editId ? "Update flight details in the system" : "Enter flight details to add it to the system"}
            align="left"
            className="mb-8 sm:mb-10"
          />
          
          <Card variant="elevated" className="border-none w-full lg:w-[80%] xl:w-[70%]">
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <Input
                  label="Airline Name" name="airline" value={formData.airline} onChange={handleChange} error={errors.airline} placeholder="e.g., Emirates"
                />
                <Input
                  label="Duration" name="duration" value={formData.duration} onChange={handleChange} error={errors.duration} placeholder="e.g., 12h 45m"
                />
                <Input
                  label="From (City)" name="from" value={formData.from} onChange={handleChange} error={errors.from} placeholder="e.g., New York"
                />
                <Input
                  label="To (City)" name="to" value={formData.to} onChange={handleChange} error={errors.to} placeholder="e.g., Dubai"
                />
                <Input
                  label="Departure Date" name="date" type="date" value={formData.date} onChange={handleChange} error={errors.date} min={new Date().toISOString().split('T')[0]}
                />
                <Input
                  label="Departure Time" name="time" type="time" value={formData.time} onChange={handleChange} error={errors.time}
                />
                <Input
                  label="Price (USD)" name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} error={errors.price} placeholder="e.g., 847.00"
                />
                <Input
                  label="Available Seats" name="seats" type="number" value={formData.seats} onChange={handleChange} error={errors.seats} placeholder="e.g., 23"
                />
              </div>
              
              <div className="pt-6 sm:pt-8 border-t border-border flex flex-col-reverse sm:flex-row items-center justify-end gap-3 sm:gap-4">
                <Button type="button" variant="subtle" size="lg" className="w-full sm:w-auto" onClick={() => navigate('/admin/dashboard')}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                  {editId ? 'Save Changes' : 'Publish Flight'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
};

export default AddFlightPage;