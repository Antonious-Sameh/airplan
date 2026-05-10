import React, { useState, useEffect } from 'react'; // أضفنا useEffect
import { Helmet } from 'react-helmet';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FlightCard from '@/components/FlightCard';
import SectionTitle from '@/components/SectionTitle';
import LoadingSpinner from '@/components/LoadingSpinner';
import { fetchFlights } from '@/services/api'; // استيراد الـ API
import { Plane } from 'lucide-react';

const FlightsPage = () => {
  const [flights, setFlights] = useState([]); // داتا الرحلات من الباك
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const getFlights = async () => {
      try {
        const { data } = await fetchFlights();
        setFlights(data);
      } catch (error) {
        console.error("Error fetching flights:", error);
      } finally {
        setIsLoading(false);
      }
    };
    getFlights();
  }, []);

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="pt-32 pb-20 min-h-screen">
          <div className="container-custom">
            <LoadingSpinner count={6} type="card" />
          </div>
        </div>
        <Footer />
      </>
    );
  }
  
  return (
    <>
      <Helmet>
        <title>Available flights - SkyLine Airways</title>
      </Helmet>
      
      <Navbar />
      
      <div className="pt-32 pb-20 min-h-screen bg-background">
        <div className="container-custom">
          <SectionTitle
            title="Available flights"
            subtitle="Browse our complete selection of flights and find the perfect journey for your travel plans"
          />
          
          {flights.length === 0 ? (
            <div className="text-center py-20">
              <Plane className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-foreground mb-2">No flights available</h3>
              <p className="text-muted-foreground">Please check back later for new flight options.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {flights.map((flight, index) => (
                // تنبيه: مونجو بيستخدم _id بدل id
                <FlightCard key={flight._id} flight={flight} index={index} />
              ))}
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default FlightsPage;