import Head from 'next/head';
import { motion } from 'framer-motion';
import Header from '../components/Layout/Header';
import HeroSection from '../components/Hero/HeroSection';
import ServicesSection from '../components/Services/ServicesSection';
import PaymentSection from '../components/Payment/PaymentSection';

export default function Home() {
  return (
    <>
      <Head>
        <title>Ayonton Systems - World-Class System Developers</title>
        <meta name="description" content="Transform your ideas into powerful digital solutions. Full-stack development, AI systems, cloud solutions, and enterprise software development." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Ayonton Systems - World-Class System Developers" />
        <meta property="og:description" content="Transform your ideas into powerful digital solutions. Full-stack development, AI systems, cloud solutions, and enterprise software." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ayonton.com" />
        <meta property="og:image" content="https://ayonton.com/og-image.jpg" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Ayonton Systems - World-Class System Developers" />
        <meta name="twitter:description" content="Transform your ideas into powerful digital solutions." />
        <meta name="twitter:image" content="https://ayonton.com/twitter-image.jpg" />
      </Head>

      <main className="min-h-screen bg-white">
        <Header />
        <HeroSection />
        <ServicesSection />
        <PaymentSection />
        
        {/* Additional sections can be added here */}
        <footer className="bg-slate-900 text-white py-12">
          <div className="container mx-auto px-6 text-center">
            <p>&copy; 2024 Ayonton Systems. All rights reserved.</p>
            <p className="text-slate-400 mt-2">Building the future, one system at a time.</p>
          </div>
        </footer>
      </main>
    </>
  );
}