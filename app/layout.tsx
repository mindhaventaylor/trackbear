import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins' 
});

export const metadata: Metadata = {
  title: 'TrackBear - Writing Project Tracker',
  description: 'Track your writing projects, set goals, build habits, and compete with friends',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className={`${inter.className} antialiased transition-colors duration-300`}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="glass-morphism border-t border-white/20 dark:border-white/10 py-16 mt-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div>
                <h3 className="font-display font-bold text-xl text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 bg-premium-gradient rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm font-bold">T</span>
                  </div>
                  TrackBear
                </h3>
                <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                  <li><a href="/" className="hover:text-premium-indigo-600 dark:hover:text-premium-cyan-400 transition-colors">Home</a></li>
                  <li><a href="/about" className="hover:text-premium-indigo-600 dark:hover:text-premium-cyan-400 transition-colors">About</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-gray-800 dark:text-white mb-4">Features</h3>
                <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                  <li><a href="/dashboard" className="hover:text-premium-indigo-600 dark:hover:text-premium-cyan-400 transition-colors">Dashboard</a></li>
                  <li><a href="/projects" className="hover:text-premium-indigo-600 dark:hover:text-premium-cyan-400 transition-colors">Projects</a></li>
                  <li><a href="/targets" className="hover:text-premium-indigo-600 dark:hover:text-premium-cyan-400 transition-colors">Targets</a></li>
                  <li><a href="/habits" className="hover:text-premium-indigo-600 dark:hover:text-premium-cyan-400 transition-colors">Habits</a></li>
                  <li><a href="/leaderboards" className="hover:text-premium-indigo-600 dark:hover:text-premium-cyan-400 transition-colors">Leaderboards</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-gray-800 dark:text-white mb-4">Legal</h3>
                <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                  <li><a href="/privacy" className="hover:text-premium-indigo-600 dark:hover:text-premium-cyan-400 transition-colors">Privacy Policy</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-gray-800 dark:text-white mb-4">Support</h3>
                <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                  <li><a href="#" className="hover:text-premium-indigo-600 dark:hover:text-premium-cyan-400 transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-premium-indigo-600 dark:hover:text-premium-cyan-400 transition-colors">Contact Us</a></li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-white/20 dark:border-white/10 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                © 2025 TrackBear. Built with care for writers everywhere. 
                <span className="ml-2 gradient-text font-medium">Made with ❤️</span>
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
