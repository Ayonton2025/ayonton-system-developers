'use client';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation'; // 👈 Added
import { useInView } from 'react-intersection-observer';
import { 
  Code2, 
  Database, 
  Bot, 
  Cloud, 
  Smartphone, 
  Shield,
  Zap,
  Globe
} from 'lucide-react';

const ServicesSection = () => {
  const router = useRouter(); // 👈 Added
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: Code2,
      title: 'Full-Stack Development',
      slug: 'full-stack-development', // 👈 Added
      description: 'End-to-end web applications using modern frameworks and architectures.',
      features: ['React/Next.js', 'Node.js/Express', 'Python/Django', 'Real-time APIs'],
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Database,
      title: 'Database Systems',
      slug: 'database-systems',
      description: 'Scalable database design, optimization, and management solutions.',
      features: ['SQL/NoSQL Design', 'Performance Tuning', 'Data Migration', 'Backup Strategies'],
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: Bot,
      title: 'AI & Chatbots',
      slug: 'ai-chatbots',
      description: 'Intelligent systems and automated conversation agents.',
      features: ['Machine Learning', 'NLP Processing', 'Custom AI Models', 'Integration APIs'],
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      slug: 'cloud-solutions',
      description: 'Deployment and management on leading cloud platforms.',
      features: ['AWS/Azure/GCP', 'Serverless Architecture', 'CI/CD Pipelines', 'Auto-scaling'],
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      slug: 'mobile-development',
      description: 'Cross-platform mobile applications for iOS and Android.',
      features: ['React Native', 'Flutter', 'Native Apps', 'App Store Deployment'],
      gradient: 'from-indigo-500 to-blue-500',
    },
    {
      icon: Shield,
      title: 'Security Systems',
      slug: 'security-systems',
      description: 'Comprehensive security solutions and penetration testing.',
      features: ['Security Audits', 'Encryption Systems', 'Security Protocols', 'Compliance'],
      gradient: 'from-red-500 to-orange-500',
    },
    {
      icon: Zap,
      title: 'System Integration',
      slug: 'system-integration',
      description: 'Seamless integration between diverse systems and platforms.',
      features: ['API Development', 'Legacy System Modernization', 'Third-party Integrations'],
      gradient: 'from-yellow-500 to-amber-500',
    },
    {
      icon: Globe,
      title: 'Enterprise Solutions',
      slug: 'enterprise-solutions',
      description: 'Custom enterprise-grade software for large organizations.',
      features: ['ERP Systems', 'CRM Development', 'Workflow Automation', 'Analytics'],
      gradient: 'from-teal-500 to-green-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Our <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Comprehensive technology solutions tailored to your business needs. 
            We build systems that scale, perform, and drive growth.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 group cursor-pointer"
            >
              <div className={`w-14 h-14 bg-gradient-to-r ${service.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-slate-600 mb-4 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-slate-500">
                    <div className={`w-1.5 h-1.5 bg-gradient-to-r ${service.gradient} rounded-full mr-3`}></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              {/* 👇 Kept as <button>, now navigates */}
              <button
                onClick={() => router.push(`/services/${service.slug}`)}
                className="w-full mt-6 py-2 text-sm font-semibold text-slate-700 hover:text-primary-600 transition-colors duration-300 group-hover:bg-slate-50 rounded-lg"
              >
                Learn More →
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-accent-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-primary-100 mb-6 text-lg">
              Let's discuss your project and build something amazing together.
            </p>
            <button 
              onClick={() => {
                const isAuthenticated = typeof window !== 'undefined' && !!localStorage.getItem('token');
                if (isAuthenticated) {
                  router.push('/dashboard');
                } else {
                  router.push('/auth/register');
                }
              }}
              className="bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Start Your Project Today
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;