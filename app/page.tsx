import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, MapPin, Clock, ShieldCheck, Wrench, Car, Disc, ChevronRight } from 'lucide-react';
import ServiceCard from '../components/service-card';
import RequestServiceForm from '../components/request-service-form';

export default function HomePage() {
  const services = [
    {
      title: "General Auto Repair",
      description: "From basic maintenance to complex engine diagnostics, we handle it all. Our factory-trained technicians explain everything in plain English so you're never in the dark about your vehicle's health.",
      items: ["Oil & Filter Changes", "Brake Inspections", "Engine Diagnostics", "Fluid Top-Offs", "Light Testing", "Maintenance Schedules"],
      icon: Wrench,
      imagePath: "/images/repair.png"
    },
    {
      title: "Collision & Body Work",
      description: "Accidents are stressful—getting your car fixed shouldn't be. Our expert body shop technicians specialize in precision repairs, from minor scrapes to major structural work, with a lifetime warranty on all labor.",
      items: ["Paint Matching", "Frame Straightening", "Dent Repair", "Glass Replacement", "Insurance Assistance", "Lifetime Warranty"],
      icon: Car,
      imagePath: "/images/collision.png",
      reverse: true
    },
    {
      title: "Performance Tires",
      description: "Your safety starts where the rubber meets the road. We stock the world's leading high-performance tire brands at up to 55% off retail prices, ensuring maximum stability and safety in all New York conditions.",
      items: ["Summer & Winter Sets", "Tire Rotation", "Wheel Alignment", "Performance Brands", "TPMS Service", "55% Off Retail"],
      icon: Disc,
      imagePath: "/images/tires.png"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <main className="pt-20">
        {/* Hero Section */}
        <section
          className="relative h-[85vh] flex items-center overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("/images/hero.png")',
            backgroundAttachment: 'fixed'
          }}
        >
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full">
            <div className="max-w-3xl space-y-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-600/90 text-sm font-bold uppercase tracking-wider">
                <ShieldCheck size={16} />
                Certified Queens Mechanics
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
                High-Performance Care for Your Vehicle.
              </h1>
              <p className="text-xl text-gray-200 leading-relaxed italic">
                From engine diagnostics in Jamaica to precision collision repair in Queens—we keep you on the track.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="#request" className="bg-orange-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-orange-700 transition flex items-center justify-center gap-2">
                  Request Service
                  <ChevronRight size={20} />
                </Link>
                <a href="https://www.google.com/maps/dir/?api=1&destination=9003+Liberty+Ave,+Jamaica,+NY+11417" target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition flex items-center justify-center gap-2">
                  <MapPin size={20} />
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Years Experience", value: "25+" },
                { label: "Happy Customers", value: "10k+" },
                { label: "Tire Savings", value: "55%" },
                { label: "Warranty", value: "Lifetime" }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl font-black text-orange-600 mb-1">{stat.value}</div>
                  <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-extrabold text-gray-900">Expertise You Can Trust</h2>
            <p className="text-lg text-gray-600">We offer comprehensive automotive services tailored to the needs of New York drivers.</p>
          </div>
          <div className="space-y-12">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </section>

        {/* Form Section */}
        <section id="request" className="py-24 bg-gray-900 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-600 skew-x-[-12deg] translate-x-24 opacity-10" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="text-white space-y-8">
                <h2 className="text-5xl font-extrabold leading-tight">Ready to Get Back on the Road?</h2>
                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-white/10 rounded-lg text-orange-500"><Phone size={24} /></div>
                    <div>
                      <h4 className="font-bold text-lg">Call Us Directly</h4>
                      <a href="tel:7183221212" className="text-gray-400 hover:text-white transition">718-322-1212</a>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-white/10 rounded-lg text-orange-500"><MapPin size={24} /></div>
                    <div>
                      <h4 className="font-bold text-lg">Visit the Shop</h4>
                      <p className="text-gray-400">9003 Liberty Ave, Jamaica, NY 11417</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-white/10 rounded-lg text-orange-500"><Clock size={24} /></div>
                    <div>
                      <h4 className="font-bold text-lg">Shop Hours</h4>
                      <p className="text-gray-400">Mon-Fri: 8AM-5PM | Sat: 8AM-1PM</p>
                    </div>
                  </div>
                </div>
              </div>
              <RequestServiceForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-900 rounded flex items-center justify-center text-white font-bold text-lg">T</div>
            <span className="font-bold text-gray-900">Trackside Auto Tech Inc.</span>
          </div>
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} Trackside Auto Tech. All rights reserved. Servicing Jamaica, NY & Queens.</p>
          <div className="flex gap-6">
            <Link href="#services" className="text-sm text-gray-500 hover:text-orange-600 transition">Services</Link>
            <Link href="#request" className="text-sm text-gray-500 hover:text-orange-600 transition">Estimate</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
