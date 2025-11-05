'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Calendar, Users, Shield, Star, Zap } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Track Your Way",
      description: "Track words, chapters, pages, scenes, lines, or time. Mix and match within projects to suit your writing style.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Stay On Target",
      description: "Set goals with date ranges, graph your progress, and see your daily performance with par tracking.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Build Writing Habits",
      description: "Track your writing habits with streak counting. No judgment for missed days, just support for your journey.",
      gradient: "from-purple-500 to-violet-500"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Words With Friends",
      description: "Create private leaderboards, invite friends, view progress, and cheer each other on.",
      gradient: "from-orange-500 to-amber-500"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-premium-purple-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-premium-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-premium-indigo-500/5 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center lg:text-left"
            >
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight"
              >
                <span className="gradient-text">Welcome to</span>
                <br />
                <span className="text-gray-800 dark:text-white">TrackBear!</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed"
              >
                TrackBear is an app that helps you track your writing projects. You can track words, 
                chapters, pages, and time. That makes it a perfect fit no matter whether you're writing 
                a novel, fanfiction, poetry, a webcomic, or anything else! You can also set writing targets, 
                track your writing habits, and set up leaderboards to include your friends. No matter what, 
                TrackBear is here to support you, however you write.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start"
              >
                <Link href="/signup" className="btn-primary text-lg px-10 py-4">
                  Get Started Free
                </Link>
                <Link href="/about" className="btn-outline text-lg px-10 py-4">
                  Learn More
                </Link>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="relative flex items-center justify-center"
            >
              <div className="relative">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <div className="w-80 h-80 md:w-96 md:h-96 rounded-3xl overflow-hidden premium-shadow-lg">
                    <Image
                      src="/images/polar_bear_hero_9.jpg"
                      alt="TrackBear Mascot"
                      width={400}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
                
                {/* Floating Elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-8 -right-8 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg"
                >
                  <Star className="h-8 w-8 text-white" />
                </motion.div>
                
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg"
                >
                  <Zap className="h-6 w-6 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 dark:text-white mb-6">
              Everything You Need to 
              <span className="gradient-text"> Track Your Writing</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Powerful features designed specifically for writers who want to achieve their goals and build lasting habits.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <FeatureCard feature={feature} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="relative z-10 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="card text-center"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-800 dark:text-white mb-6">
              No Funny Business
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              TrackBear is not a social network. There are no ads, no data harvesting, and no hidden costs. 
              Your writing data stays private and is always free to use.
            </p>
            <Link href="/privacy" className="btn-outline inline-flex items-center gap-2">
              Read Our Privacy Policy
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-3xl bg-premium-gradient p-12 text-center text-white"
          >
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Ready to Start Tracking?
              </h2>
              <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90">
                Join writers worldwide who are achieving their writing goals with TrackBear.
              </p>
              <Link href="/signup" className="inline-block bg-white text-premium-indigo-600 hover:bg-gray-100 font-bold px-12 py-4 rounded-2xl text-lg transition-all duration-300 hover:scale-105">
                Sign Up Now - It's Free
              </Link>
            </div>
            
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ feature }: { feature: { icon: React.ReactNode; title: string; description: string; gradient: string } }) {
  return (
    <div className="card-interactive text-center h-full">
      <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
        {feature.icon}
      </div>
      <h3 className="text-xl font-display font-semibold text-gray-800 dark:text-white mb-4">
        {feature.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
        {feature.description}
      </p>
    </div>
  );
}
