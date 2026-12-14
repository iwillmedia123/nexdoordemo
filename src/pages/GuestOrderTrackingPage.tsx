import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { GuestTrackingPage } from './guest/GuestTrackingPage';

export const GuestOrderTrackingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between pt-16">
      <Navbar />
      <main className="flex-1">
        <GuestTrackingPage />
      </main>
      <Footer />
    </div>
  );
};
