'use client';
import { motion } from 'framer-motion';
import { Code2, Database, Bot, Cloud, ArrowRight, Play } from 'lucide-react';
import { useRouter } from 'next/navigation';

const HeroSection = () => {
  const router = useRouter();
  const features = [
    { icon: Code2, text: 'Full-Stack Development' },
    { icon: Database, text: 'Database Systems' },
    { icon: Bot, text: 'AI & Chatbots' },
    { icon: Cloud, text: 'Cloud Solutions' },
  ];

  const handleStartProject = () => {
    const isAuthenticated = typeof window !== 'undefined' && !!localStorage.getItem('token');
    if (isAuthenticated) {
      router.push('/dashboard');
    } else {
      router.push('/auth/register');
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-500/10 via-slate-900 to-slate-900"></div>
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
              <span className="w-2 h-2 bg-accent-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-primary-200 text-sm">World-Class System Developers</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Build The Future With
              <span className="bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent"> Code</span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              We transform complex ideas into powerful, scalable digital solutions. 
              From enterprise systems to cutting-edge AI applications - we build it all.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="flex items-center space-x-3 text-gray-300"
                >
                  <feature.icon className="w-5 h-5 text-accent-400" />
                  <span className="text-sm">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStartProject}
                className="bg-gradient-to-r from-primary-600 to-accent-500 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center space-x-2 hover:shadow-2xl transition-all duration-300"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-gray-600 text-gray-300 px-8 py-4 rounded-full font-semibold flex items-center justify-center space-x-2 hover:bg-white/5 transition-all duration-300"
              >
                <Play className="w-5 h-5" />
                <span>View Our Work</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Content - Animated Code Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
              {/* Window Controls */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              
              {/* Code Editor */}
              <div className="font-mono text-sm">
                <div className="text-gray-500 mb-4">// Building the future, one line at a time</div>
                <div className="space-y-2">
                  <div>
                    <span className="text-purple-400">class</span>{' '}
                    <span className="text-green-400">DigitalSolution</span>{' '}
                    <span className="text-gray-500">{'{'}</span>
                  </div>
                  <div className="ml-4">
                    <span className="text-blue-400">constructor</span>
                    <span className="text-gray-500">() {'{'}</span>
                  </div>
                  <div className="ml-8 text-yellow-300">this.innovation = true;</div>
                  <div className="ml-8 text-yellow-300">this.scalability = 'infinite';</div>
                  <div className="ml-4 text-gray-500">{'}'}</div>
                  <div className="text-gray-500">{'}'}</div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-accent-500 text-white px-4 py-2 rounded-lg shadow-lg"
            >
              AI Powered
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-primary-500 text-white px-4 py-2 rounded-lg shadow-lg"
            >
              Cloud Native
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;