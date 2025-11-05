'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, Flame, CheckCircle } from 'lucide-react';
import type { Habit } from '@/lib/types';

export default function HabitsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    frequency: 'daily',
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
      loadHabits(data.user.id);
    } catch (error) {
      console.error('Auth check error:', error);
      router.push('/login');
    }
  };

  const loadHabits = async (userId: string) => {
    try {
      const response = await fetch(`/api/habits?userId=${userId}`);
      const data = await response.json();
      setHabits(data.habits || []);
    } catch (error) {
      console.error('Error loading habits:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/habits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          title: formData.title,
          description: formData.description,
          frequency: formData.frequency,
        }),
      });

      if (response.ok) {
        setShowForm(false);
        setFormData({ title: '', description: '', frequency: 'daily' });
        loadHabits(user.id);
      }
    } catch (error) {
      console.error('Error creating habit:', error);
    }
  };

  const handleMarkComplete = async (habitId: string) => {
    const today = new Date().toISOString().split('T')[0];

    try {
      const response = await fetch('/api/habits', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: habitId,
          date: today,
        }),
      });

      if (response.ok) {
        loadHabits(user.id);
      }
    } catch (error) {
      console.error('Error marking habit complete:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this habit?')) return;

    try {
      const response = await fetch(`/api/habits?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        loadHabits(user.id);
      }
    } catch (error) {
      console.error('Error deleting habit:', error);
    }
  };

  const isCompletedToday = (habit: Habit) => {
    const today = new Date().toISOString().split('T')[0];
    return habit.completedDates.includes(today);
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
          <h1 className="text-4xl font-bold text-bear-900 dark:text-white">Writing Habits</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> New Habit
          </button>
        </div>

        {showForm && (
          <div className="card mb-8">
            <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-4">Create New Habit</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-bear-700 dark:text-bear-300 mb-2">
                  Habit Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field"
                  required
                  placeholder="Daily Writing"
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
                  placeholder="Write at least 500 words every day"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-bear-700 dark:text-bear-300 mb-2">
                  Frequency
                </label>
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                  className="input-field"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button type="submit" className="btn-primary">Create Habit</button>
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
          {habits.map((habit) => {
            const completedToday = isCompletedToday(habit);

            return (
              <div key={habit.id} className="card hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-xl text-bear-900 dark:text-white">{habit.title}</h3>
                  <button
                    onClick={() => handleDelete(habit.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <p className="text-bear-600 dark:text-bear-400 mb-4">{habit.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Flame className="text-orange-500" size={28} />
                    <div>
                      <div className="text-2xl font-bold text-bear-900 dark:text-white">
                        {habit.currentStreak}
                      </div>
                      <div className="text-xs text-bear-600 dark:text-bear-400">
                        day streak
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-semibold text-bear-900 dark:text-white">
                      {habit.longestStreak}
                    </div>
                    <div className="text-xs text-bear-600 dark:text-bear-400">
                      longest
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => !completedToday && handleMarkComplete(habit.id)}
                  disabled={completedToday}
                  className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors ${
                    completedToday
                      ? 'bg-green-500 text-white cursor-not-allowed'
                      : 'bg-primary-600 hover:bg-primary-700 text-white'
                  }`}
                >
                  <CheckCircle size={20} />
                  {completedToday ? 'Completed Today' : 'Mark Complete'}
                </button>
                
                <div className="mt-3 text-xs text-bear-500 dark:text-bear-400 text-center capitalize">
                  {habit.frequency} habit
                </div>
              </div>
            );
          })}
        </div>

        {habits.length === 0 && !showForm && (
          <div className="card text-center py-12">
            <p className="text-xl text-bear-600 dark:text-bear-400 mb-4">
              No habits yet. Create your first writing habit!
            </p>
            <button onClick={() => setShowForm(true)} className="btn-primary">
              Create Your First Habit
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
