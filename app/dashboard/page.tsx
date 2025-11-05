'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BookOpen, Target, Calendar, TrendingUp, Plus, Zap, Users, Award } from 'lucide-react';
import type { Project, Target as TargetType, Habit } from '@/lib/types';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [targets, setTargets] = useState<TargetType[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();

      if (!data.user) {
        router.push('/login');
        return;
      }

      setUser(data.user);
      loadDashboardData(data.user.id);
    } catch (error) {
      console.error('Auth check error:', error);
      router.push('/login');
    }
  };

  const loadDashboardData = async (userId: string) => {
    try {
      const [projectsRes, targetsRes, habitsRes] = await Promise.all([
        fetch(`/api/projects?userId=${userId}`),
        fetch(`/api/targets?userId=${userId}`),
        fetch(`/api/habits?userId=${userId}`),
      ]);

      const projectsData = await projectsRes.json();
      const targetsData = await targetsRes.json();
      const habitsData = await habitsRes.json();

      setProjects(projectsData.projects || []);
      setTargets(targetsData.targets || []);
      setHabits(habitsData.habits || []);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-bear-600 dark:text-bear-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-premium-purple-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-premium-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-premium-indigo-500/5 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="relative z-10 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl font-display font-bold mb-4"
            >
              <span className="gradient-text">Welcome back,</span>
              <br />
              <span className="text-gray-800 dark:text-white">{user?.username}!</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            >
              Here's your personalized writing dashboard with insights, progress tracking, and goal management
            </motion.p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            <StatCard
              icon={<BookOpen className="h-8 w-8" />}
              title="Active Projects"
              value={projects.length}
              link="/projects"
              color="bg-gradient-to-br from-blue-500 to-blue-600"
              delay={0}
            />
            <StatCard
              icon={<Target className="h-8 w-8" />}
              title="Active Targets"
              value={targets.length}
              link="/targets"
              color="bg-gradient-to-br from-green-500 to-emerald-600"
              delay={0.1}
            />
            <StatCard
              icon={<Calendar className="h-8 w-8" />}
              title="Active Habits"
              value={habits.length}
              link="/habits"
              color="bg-gradient-to-br from-purple-500 to-violet-600"
              delay={0.2}
            />
            <StatCard
              icon={<Zap className="h-8 w-8" />}
              title="Current Streak"
              value={habits[0]?.currentStreak || 0}
              suffix="days"
              color="bg-gradient-to-br from-orange-500 to-amber-600"
              delay={0.3}
            />
          </motion.div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Projects Section */}
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-display font-bold text-gray-800 dark:text-white flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-white" />
                  </div>
                  Recent Projects
                </h2>
                <Link href="/projects" className="btn-primary flex items-center gap-2">
                  <Plus size={18} /> New Project
                </Link>
              </div>
              <div className="space-y-4">
                {projects.slice(0, 3).map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
                {projects.length === 0 && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="card text-center py-12"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-premium-indigo-800 dark:to-premium-indigo-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <BookOpen className="h-8 w-8 text-gray-400" />
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">No projects yet. Start your writing journey!</p>
                    <Link href="/projects" className="btn-primary">
                      Create Your First Project
                    </Link>
                  </motion.div>
                )}
              </div>
            </motion.section>

            {/* Targets Section */}
            <motion.section
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-display font-bold text-gray-800 dark:text-white flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Target className="h-5 w-5 text-white" />
                  </div>
                  Active Targets
                </h2>
                <Link href="/targets" className="btn-primary flex items-center gap-2">
                  <Plus size={18} /> New Target
                </Link>
              </div>
              <div className="space-y-4">
                {targets.slice(0, 3).map((target, index) => (
                  <motion.div
                    key={target.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  >
                    <TargetCard target={target} />
                  </motion.div>
                ))}
                {targets.length === 0 && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    className="card text-center py-12"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-premium-indigo-800 dark:to-premium-indigo-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Target className="h-8 w-8 text-gray-400" />
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">Set your first writing goal and start tracking progress!</p>
                    <Link href="/targets" className="btn-primary">
                      Set Your First Target
                    </Link>
                  </motion.div>
                )}
              </div>
            </motion.section>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, suffix, link, color, delay = 0 }: any) {
  const CardContent = (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="stat-card"
    >
      <div className="flex items-center gap-4">
        <div className={`${color} p-4 rounded-2xl text-white shadow-lg`}>
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{title}</p>
          <div className="flex items-baseline gap-1">
            <p className="text-3xl font-display font-bold text-gray-800 dark:text-white">
              {value.toLocaleString()}
            </p>
            {suffix && (
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {suffix}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );

  if (link) {
    return (
      <Link href={link} className="block hover:no-underline">
        {CardContent}
      </Link>
    );
  }

  return CardContent;
}

function ProjectCard({ project }: { project: Project }) {
  const progress = project.targetValue ? (project.currentValue / project.targetValue) * 100 : 0;
  
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="card-interactive"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-display font-semibold text-gray-800 dark:text-white">
          {project.title}
        </h3>
        <div className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-medium rounded-full">
          {project.trackingMethod}
        </div>
      </div>
      
      <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
        {project.description || 'No description provided'}
      </p>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Progress
          </span>
          <span className="text-lg font-semibold text-gray-800 dark:text-white">
            {project.currentValue.toLocaleString()} / {project.targetValue?.toLocaleString() || 'No target'}
          </span>
        </div>
        
        {project.targetValue && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">
                {Math.round(progress)}% complete
              </span>
              <span className="text-gray-500 dark:text-gray-400">
                {Math.max(0, project.targetValue - project.currentValue).toLocaleString()} remaining
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-premium-indigo-800 rounded-full h-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
              />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function TargetCard({ target }: { target: TargetType }) {
  const progress = (target.currentValue / target.targetValue) * 100;
  const daysLeft = Math.ceil((new Date(target.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  const isOverdue = daysLeft < 0;
  const daysLeftDisplay = isOverdue ? `Overdue by ${Math.abs(daysLeft)} days` : `${daysLeft} days left`;
  
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="card-interactive"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-display font-semibold text-gray-800 dark:text-white">
          {target.title}
        </h3>
        <div className={`px-3 py-1 text-xs font-medium rounded-full ${
          isOverdue 
            ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
            : daysLeft <= 7
            ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
            : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
        }`}>
          {daysLeftDisplay}
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Progress
          </span>
          <span className="text-lg font-semibold text-gray-800 dark:text-white">
            {Math.round(progress)}%
          </span>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">
              {target.currentValue.toLocaleString()} / {target.targetValue.toLocaleString()}
            </span>
            <span className="text-gray-500 dark:text-gray-400">
              {Math.max(0, target.targetValue - target.currentValue).toLocaleString()} remaining
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-premium-indigo-800 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              className={`h-full rounded-full ${
                isOverdue
                  ? 'bg-gradient-to-r from-red-500 to-red-600'
                  : progress >= 100
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                  : 'bg-gradient-to-r from-green-500 to-emerald-500'
              }`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
