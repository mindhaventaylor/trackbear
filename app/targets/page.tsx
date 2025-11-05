'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, Target as TargetIcon } from 'lucide-react';
import type { Target } from '@/lib/types';

export default function TargetsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [targets, setTargets] = useState<Target[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    targetValue: '',
    startDate: '',
    endDate: '',
    trackingMethod: 'words',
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
      loadTargets(data.user.id);
    } catch (error) {
      console.error('Auth check error:', error);
      router.push('/login');
    }
  };

  const loadTargets = async (userId: string) => {
    try {
      const response = await fetch(`/api/targets?userId=${userId}`);
      const data = await response.json();
      setTargets(data.targets || []);
    } catch (error) {
      console.error('Error loading targets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/targets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          title: formData.title,
          description: formData.description,
          targetValue: parseInt(formData.targetValue),
          startDate: formData.startDate,
          endDate: formData.endDate,
          trackingMethod: formData.trackingMethod,
          projectIds: [],
        }),
      });

      if (response.ok) {
        setShowForm(false);
        setFormData({ title: '', description: '', targetValue: '', startDate: '', endDate: '', trackingMethod: 'words' });
        loadTargets(user.id);
      }
    } catch (error) {
      console.error('Error creating target:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this target?')) return;

    try {
      const response = await fetch(`/api/targets?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        loadTargets(user.id);
      }
    } catch (error) {
      console.error('Error deleting target:', error);
    }
  };

  const calculateDaysRemaining = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const calculateParForDay = (target: Target) => {
    const start = new Date(target.startDate);
    const end = new Date(target.endDate);
    const now = new Date();
    const totalDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    const daysElapsed = Math.ceil((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    const expectedProgress = (daysElapsed / totalDays) * target.targetValue;
    return Math.round(expectedProgress);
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
          <h1 className="text-4xl font-bold text-bear-900 dark:text-white">Writing Targets</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> New Target
          </button>
        </div>

        {showForm && (
          <div className="card mb-8">
            <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-4">Create New Target</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-bear-700 dark:text-bear-300 mb-2">
                  Target Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field"
                  required
                  placeholder="NaNoWriMo 2025"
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
                  placeholder="Complete 50,000 words in November"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-bear-700 dark:text-bear-300 mb-2">
                    Tracking Method
                  </label>
                  <select
                    value={formData.trackingMethod}
                    onChange={(e) => setFormData({ ...formData, trackingMethod: e.target.value })}
                    className="input-field"
                  >
                    <option value="words">Words</option>
                    <option value="chapters">Chapters</option>
                    <option value="pages">Pages</option>
                    <option value="scenes">Scenes</option>
                    <option value="lines">Lines</option>
                    <option value="time">Time (minutes)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-bear-700 dark:text-bear-300 mb-2">
                    Target Value
                  </label>
                  <input
                    type="number"
                    value={formData.targetValue}
                    onChange={(e) => setFormData({ ...formData, targetValue: e.target.value })}
                    className="input-field"
                    required
                    placeholder="50000"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-bear-700 dark:text-bear-300 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-bear-700 dark:text-bear-300 mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button type="submit" className="btn-primary">Create Target</button>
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
          {targets.map((target) => {
            const progress = (target.currentValue / target.targetValue) * 100;
            const daysLeft = calculateDaysRemaining(target.endDate);
            const parForDay = calculateParForDay(target);
            const onTrack = target.currentValue >= parForDay;

            return (
              <div key={target.id} className="card hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <TargetIcon className="text-green-600" size={24} />
                    <h3 className="font-bold text-xl text-bear-900 dark:text-white">{target.title}</h3>
                  </div>
                  <button
                    onClick={() => handleDelete(target.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <p className="text-bear-600 dark:text-bear-400 mb-4">{target.description}</p>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-bear-600 dark:text-bear-400">Progress</span>
                    <span className="font-semibold text-bear-900 dark:text-white">
                      {target.currentValue.toLocaleString()} / {target.targetValue.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="w-full bg-bear-200 dark:bg-bear-700 rounded-full h-3">
                    <div
                      className="bg-green-600 h-3 rounded-full transition-all"
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-bear-600 dark:text-bear-400">
                      {daysLeft > 0 ? `${daysLeft} days left` : 'Ended'}
                    </span>
                    <span className={`font-semibold ${onTrack ? 'text-green-600' : 'text-orange-600'}`}>
                      {onTrack ? 'On Track' : 'Behind'}
                    </span>
                  </div>
                  
                  <div className="text-xs text-bear-500 dark:text-bear-400">
                    Par for today: {parForDay.toLocaleString()} {target.trackingMethod}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {targets.length === 0 && !showForm && (
          <div className="card text-center py-12">
            <p className="text-xl text-bear-600 dark:text-bear-400 mb-4">
              No targets yet. Set your first writing goal!
            </p>
            <button onClick={() => setShowForm(true)} className="btn-primary">
              Create Your First Target
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
