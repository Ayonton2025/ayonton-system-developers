'use client';

import { useEffect } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  ArrowLeft, 
  Mail, 
  Phone, 
  Clock, 
  Download,
  Calendar,
  Users,
  FileText,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

export default function ThankYouPage() {
  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Head>
        <title>Thank You | Ayonton Systems</title>
        <meta name="description" content="Thank you for contacting Ayonton Systems. We'll be in touch soon!" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        {/* Navigation */}
        <nav className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
          <div className="container mx-auto px-6 py-4">
            <Link href="/" className="flex items-center text-slate-300 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Link>
          </div>
        </nav>

        <div className="container mx-auto px-6 py-16">
          <div className="max-w-4xl mx-auto">
            {/* Success Animation */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ 
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
              className="text-center mb-12"
            >
              <div className="relative inline-block">
                <div className="w-32 h-32 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle className="w-20 h-20 text-green-400" />
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -top-2 -right-2"
                >
                  <Sparkles className="w-10 h-10 text-yellow-400" />
                </motion.div>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Thank You for Contacting Us!
              </h1>
              
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                Your message has been received successfully. Our team will review your inquiry and contact you within 24 hours.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* What Happens Next */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700"
              >
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <Clock className="w-6 h-6 mr-3 text-blue-400" />
                  What Happens Next
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                      <span className="font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Initial Review</h4>
                      <p className="text-slate-400 text-sm">
                        Our team reviews your project details within 2-4 hours
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                      <span className="font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Expert Consultation</h4>
                      <p className="text-slate-400 text-sm">
                        Schedule a free 30-minute consultation with our specialists
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                      <span className="font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Custom Proposal</h4>
                      <p className="text-slate-400 text-sm">
                        Receive a detailed project proposal with timeline and pricing
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                      <span className="font-bold">4</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Project Kickoff</h4>
                      <p className="text-slate-400 text-sm">
                        Begin development with your dedicated team
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700"
              >
                <h3 className="text-2xl font-bold mb-6">Need Immediate Assistance?</h3>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center mb-3">
                      <Phone className="w-5 h-5 text-green-400 mr-3" />
                      <h4 className="font-semibold">Call Us Directly</h4>
                    </div>
                    <a 
                      href="tel:+15551234567" 
                      className="text-lg text-slate-300 hover:text-primary-400 transition-colors block mb-2"
                    >
                      +1 (555) 123-4567
                    </a>
                    <p className="text-sm text-slate-500">Available Mon-Fri, 9AM-6PM EST</p>
                  </div>

                  <div>
                    <div className="flex items-center mb-3">
                      <Mail className="w-5 h-5 text-blue-400 mr-3" />
                      <h4 className="font-semibold">Email Support</h4>
                    </div>
                    <a 
                      href="mailto:support@ayonton.com" 
                      className="text-lg text-slate-300 hover:text-primary-400 transition-colors block mb-2"
                    >
                      support@ayonton.com
                    </a>
                    <p className="text-sm text-slate-500">Emergency support for existing clients</p>
                  </div>

                  <div>
                    <div className="flex items-center mb-3">
                      <Calendar className="w-5 h-5 text-purple-400 mr-3" />
                      <h4 className="font-semibold">Schedule a Call</h4>
                    </div>
                    <a 
                      href="https://calendly.com/ayonton/consultation" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary-400 hover:text-primary-300"
                    >
                      Book on Calendly
                      <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Resources */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 mb-12"
            >
              <h3 className="text-2xl font-bold mb-6">Helpful Resources</h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                <a 
                  href="/resources/case-studies.pdf" 
                  className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-primary-500/30 transition-colors group"
                >
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-lg bg-blue-500/20 mr-4">
                      <FileText className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <div className="font-semibold group-hover:text-primary-400 transition-colors">
                        Case Studies
                      </div>
                      <div className="text-sm text-slate-500">See our previous work</div>
                    </div>
                  </div>
                </a>

                <a 
                  href="/resources/process-guide.pdf" 
                  className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-primary-500/30 transition-colors group"
                >
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-lg bg-green-500/20 mr-4">
                      <Users className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <div className="font-semibold group-hover:text-primary-400 transition-colors">
                        Process Guide
                      </div>
                      <div className="text-sm text-slate-500">How we work</div>
                    </div>
                  </div>
                </a>

                <a 
                  href="/resources/tech-stack.pdf" 
                  className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-primary-500/30 transition-colors group"
                >
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-lg bg-purple-500/20 mr-4">
                      <Download className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <div className="font-semibold group-hover:text-primary-400 transition-colors">
                        Technology Stack
                      </div>
                      <div className="text-sm text-slate-500">Our tools & technologies</div>
                    </div>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-center space-y-6"
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/"
                  className="bg-gradient-to-r from-primary-600 to-accent-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105 inline-flex items-center justify-center"
                >
                  Return to Homepage
                </Link>
                
                <Link
                  href="/#services"
                  className="border-2 border-slate-700 text-slate-300 px-8 py-4 rounded-full font-semibold hover:bg-slate-800 transition-colors inline-flex items-center justify-center"
                >
                  Browse Our Services
                </Link>
              </div>

              <p className="text-slate-500 text-sm">
                You'll receive a confirmation email shortly. Check your spam folder if you don't see it.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}