'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, Trophy, Users as UsersIcon } from 'lucide-react';
import type { Leaderboard } from '@/lib/types';

export default function LeaderboardsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [leaderboards, setLeaderboards] = useState<Leaderboard[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    trackingPeriod: 'monthly',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthAndLoad();
  }, []);

  const checkAuthAndLoad = async () => {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();

      if (!data.user) {
        router.push('/login');
        return;
      }

      setUser(data.user);
      loadLeaderboards(data.user.id);
    } catch (error) {
      console.error('Auth check error:', error);
      router.push('/login');
    }
  };

  const loadLeaderboards = async (userId: string) => {
    try {
      const response = await fetch(`/api/leaderboards?userId=${userId}`);
      const data = await response.json();
      setLeaderboards(data.leaderboards || []);
    } catch (error) {
      console.error('Error loading leaderboards:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/leaderboards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ownerId: user.id,
          title: formData.title,
          description: formData.description,
          trackingPeriod: formData.trackingPeriod,
        }),
      });

      if (response.ok) {
        setShowForm(false);
        setFormData({ title: '', description: '', trackingPeriod: 'monthly' });
        loadLeaderboards(user.id);
      }
    } catch (error) {
      console.error('Error creating leaderboard:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this leaderboard?')) return;

    try {
      const response = await fetch(`/api/leaderboards?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        loadLeaderboards(user.id);
      }
    } catch (error) {
      console.error('Error deleting leaderboard:', error);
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
    <div className="min-h-screen bg-gradient-to-b from-bear-50 to-white dark:from-bear-900 dark:to-bear-800 py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-bear-900 dark:text-white">Leaderboards</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> New Leaderboard
          </button>
        </div>

        {showForm && (
          <div className="card mb-8">
            <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-4">Create New Leaderboard</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-bear-700 dark:text-bear-300 mb-2">
                  Leaderboard Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field"
                  required
                  placeholder="November Writing Challenge"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-bear-700 dark:text-bear-300 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-field"
                  rows={3}
                  placeholder="Who can write the most in November?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-bear-700 dark:text-bear-300 mb-2">
                  Tracking Period
                </label>
                <select
                  value={formData.trackingPeriod}
                  onChange={(e) => setFormData({ ...formData, trackingPeriod: e.target.value })}
                  className="input-field"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="all-time">All Time</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button type="submit" className="btn-primary">Create Leaderboard</button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leaderboards.map((leaderboard) => (
            <div key={leaderboard.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="text-yellow-500" size={24} />
                  <h3 className="font-bold text-xl text-bear-900 dark:text-white">{leaderboard.title}</h3>
                </div>
                {leaderboard.ownerId === user?.id && (
                  <button
                    onClick={() => handleDelete(leaderboard.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
              
              <p className="text-bear-600 dark:text-bear-400 mb-4">{leaderboard.description}</p>
              
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-bear-200 dark:border-bear-700">
                <div className="flex items-center gap-2">
                  <UsersIcon size={20} className="text-bear-600 dark:text-bear-400" />
                  <span className="text-sm text-bear-600 dark:text-bear-400">
                    {leaderboard.memberIds.length} {leaderboard.memberIds.length === 1 ? 'member' : 'members'}
                  </span>
                </div>
                <span className="text-sm text-bear-600 dark:text-bear-400 capitalize">
                  {leaderboard.trackingPeriod}
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-yellow-500 text-white font-bold rounded-full">
                      1
                    </div>
                    <span className="font-semibold text-bear-900 dark:text-white">{user?.username}</span>
                  </div>
                  <span className="font-bold text-bear-900 dark:text-white">12,500</span>
                </div>
                
                <div className="text-center text-sm text-bear-500 dark:text-bear-400 py-2">
                  Invite friends to compete
                </div>
              </div>
              
              {leaderboard.ownerId === user?.id && (
                <button className="w-full mt-4 btn-secondary text-sm">
                  Invite Friends
                </button>
              )}
            </div>
          ))}
        </div>

        {leaderboards.length === 0 && !showForm && (
          <div className="card text-center py-12">
            <p className="text-xl text-bear-600 dark:text-bear-400 mb-4">
              No leaderboards yet. Create one to compete with friends!
            </p>
            <button onClick={() => setShowForm(true)} className="btn-primary">
              Create Your First Leaderboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
