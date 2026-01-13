import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Zap, DollarSign, Headphones, Wifi, Clock, Home, Building2, CheckCircle, Star, MapPin } from 'lucide-react';
import { packages, testimonials, features, companyInfo } from '../mock';

const HomePage = () => {
  const navigate = useNavigate();

  const iconMap = {
    'zap': Zap,
    'dollar-sign': DollarSign,
    'headphones': Headphones,
    'wifi': Wifi,
    'clock': Clock
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-green-50"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-green-100 text-green-700 hover:bg-green-200 border-green-300">
              Trusted by 10,000+ Customers
            </Badge>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-blue-900 mb-6 leading-tight">
              Reliable Home & Business Internet You Can Trust
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Fast, affordable, and stable internet solutions for homes and businesses across Kenya.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => scrollToSection('cta')}
                className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-6 transform transition-all hover:scale-105 shadow-lg"
              >
                Get Connected
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('packages')}
                className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white text-lg px-8 py-6 transform transition-all hover:scale-105"
              >
                View Packages
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Internet Packages Section */}
      <section id="packages" className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">Our Internet Packages</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the perfect plan for your needs. All packages include free installation and 24/7 support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <Card
                key={pkg.id}
                className={`relative overflow-hidden transition-all transform hover:scale-105 hover:shadow-xl ${
                  pkg.popular ? 'border-green-500 border-2 shadow-lg' : 'border-gray-200'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-green-500 text-white px-4 py-1 text-xs font-semibold rounded-bl-lg">
                    POPULAR
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-sm">
                      {pkg.idealFor}
                    </Badge>
                  </div>
                  <CardTitle className="text-3xl font-bold text-blue-900">{pkg.speed}</CardTitle>
                  <CardDescription className="text-base">{pkg.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold text-blue-900">KSH {pkg.price.toLocaleString()}</span>
                      <span className="text-gray-600 ml-2">/ month</span>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => scrollToSection('cta')}
                    className={`w-full ${
                      pkg.popular
                        ? 'bg-green-500 hover:bg-green-600 text-white'
                        : 'bg-blue-900 hover:bg-blue-800 text-white'
                    } transition-all`}
                  >
                    Get Started
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section id="about" className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">Why Choose Cenex Consult</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to providing the best internet experience in Kenya.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = iconMap[feature.icon];
              return (
                <div
                  key={feature.id}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-blue-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Home & Business Solutions */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Home Internet */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100">
              <div className="w-16 h-16 bg-blue-900 rounded-xl flex items-center justify-center mb-6">
                <Home className="w-9 h-9 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Home Internet</h3>
              <p className="text-gray-600 mb-6">
                Perfect for modern households with multiple devices and entertainment needs.
              </p>
              <ul className="space-y-3 mb-6">
                {['Streaming in HD & 4K', 'Online gaming', 'Video calls & classes', 'Smart home devices'].map(
                  (item, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  )
                )}
              </ul>
              <Button
                onClick={() => scrollToSection('packages')}
                className="bg-blue-900 hover:bg-blue-800 text-white"
              >
                View Home Plans
              </Button>
            </div>

            {/* Business Internet */}
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl shadow-lg border border-green-100">
              <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mb-6">
                <Building2 className="w-9 h-9 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Business Internet</h3>
              <p className="text-gray-600 mb-6">
                Reliable, high-speed connectivity to keep your business running smoothly.
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  'Dedicated speeds',
                  'Stable connectivity',
                  'Office & enterprise solutions',
                  'Priority technical support'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => scrollToSection('packages')}
                className="bg-green-500 hover:bg-green-600 text-white"
              >
                View Business Plans
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Area */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <MapPin className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">Wide Coverage Across Kenya</h2>
            <p className="text-lg text-gray-600 mb-8">
              We provide reliable internet services to homes and businesses across Nairobi and surrounding areas.
              Check if we're available in your location.
            </p>
            <Button
              onClick={() => navigate('/contact')}
              size="lg"
              className="bg-green-500 hover:bg-green-600 text-white px-8"
            >
              Check Availability
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">What Our Customers Say</h2>
            <p className="text-lg text-gray-600">Don't just take our word for it</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-gray-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex mb-2">
                    {[...Array(testimonial.rating)].map((_, idx) => (
                      <Star key={idx} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <CardDescription>{testimonial.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 italic">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-16 sm:py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-green-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Get Connected?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Join thousands of satisfied customers enjoying fast and reliable internet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate('/contact')}
                className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-6 transform transition-all hover:scale-105 shadow-xl"
              >
                Request Installation
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  window.location.href = `https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}`;
                }}
                className="border-2 border-white text-white hover:bg-white hover:text-blue-900 text-lg px-8 py-6 transform transition-all hover:scale-105"
              >
                Talk to Sales
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
