import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar.jsx';
import Footer from '@/components/Footer.jsx';
import SearchBox from '@/components/SearchBox.jsx';
import SectionTitle from '@/components/SectionTitle.jsx';
import DestinationCard from '@/components/DestinationCard.jsx';
import FeatureCard from '@/components/FeatureCard.jsx';
import FlightCard from '@/components/FlightCard.jsx';
import destinations from '@/data/destinations.json';
import { useAuth } from '@/context/AuthContext.jsx';

const HomePage = () => {
  const { user } = useAuth();
  const [featuredFlights, setFeaturedFlights] = useState([]);

  useEffect(() => {
    const allFlights = JSON.parse(localStorage.getItem('flights') || '[]');
    setFeaturedFlights(allFlights.slice(0, 3));
  }, []);

  const features = [
    {
      title: 'Best price guarantee',
      description: 'Find the most competitive fares with our price match promise. We continuously monitor prices to ensure you get the best deal available.'
    },
    {
      title: 'Instant booking confirmation',
      description: 'Receive immediate confirmation and e-tickets sent directly to your email. No waiting, no hassle, just seamless booking.'
    },
    {
      title: '24/7 customer support',
      description: 'Our dedicated team is available around the clock to assist with any questions or changes to your travel plans.'
    },
    {
      title: 'Flexible cancellation',
      description: 'Plans change, and we understand. Enjoy flexible cancellation options on most bookings with transparent refund policies.'
    }
  ];
  
  return (
    <>
      <Helmet>
        <title>Home - SkyLine Airways</title>
        <meta name="description" content="Discover the world with SkyLine Airways. Book flights to top destinations worldwide." />
      </Helmet>
      
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(https://images.unsplash.com/photo-1609480581813-62a55f47d332)` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/60 to-slate-950/90 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10 container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            {user && (
              <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm sm:text-base font-medium mb-6 sm:mb-8">
                Welcome back, {user.fullName?.split(' ')[0]}
              </span>
            )}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 sm:mb-8 leading-tight tracking-tight" style={{letterSpacing: '-0.02em'}}>
              Where will your next adventure take you?
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-10 sm:mb-14 max-w-2xl mx-auto leading-relaxed font-medium">
              Find the best deals on flights to destinations worldwide and experience travel like never before.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto max-w-5xl"
          >
            <SearchBox />
          </motion.div>
        </div>
      </section>
      
      {/* Featured Flights */}
      <section className="section-spacing bg-background">
        <div className="container-custom">
          <SectionTitle
            title="Featured flights"
            subtitle="Take advantage of our special offers and save on your next journey"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredFlights.map((flight, index) => (
              <FlightCard key={flight.id} flight={flight} index={index} />
            ))}
            {featuredFlights.length === 0 && (
              <div className="col-span-full text-center text-muted-foreground py-12 bg-muted/30 rounded-2xl border border-dashed border-border">
                No flights currently available. Check back later.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="section-spacing bg-muted/50 border-y border-border">
        <div className="container-custom">
          <SectionTitle
            title="Popular destinations"
            subtitle="Explore our most sought-after travel destinations and start planning your next adventure"
          />
          
          <div className="space-y-16 sm:space-y-20 lg:space-y-24">
            {destinations.slice(0, 4).map((destination, index) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                index={index}
                reverse={index % 2 !== 0}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Features */}
      <section className="section-spacing bg-background">
        <div className="container-custom">
          <SectionTitle
            title="Why choose us"
            subtitle="Experience the difference with our commitment to exceptional service and value"
          />
          
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 sm:gap-y-16">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                number={`0${index + 1}`}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default HomePage;