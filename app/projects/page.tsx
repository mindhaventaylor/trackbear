'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, Edit } from 'lucide-react';
import type { Project } from '@/lib/types';

export default function ProjectsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    trackingMethod: 'words',
    targetValue: '',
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
      loadProjects(data.user.id);
    } catch (error) {
      console.error('Auth check error:', error);
      router.push('/login');
    }
  };

  const loadProjects = async (userId: string) => {
    try {
      const response = await fetch(`/api/projects?userId=${userId}`);
      const data = await response.json();
      setProjects(data.projects || []);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          title: formData.title,
          description: formData.description,
          trackingMethod: formData.trackingMethod,
          targetValue: formData.targetValue ? parseInt(formData.targetValue) : undefined,
        }),
      });

      if (response.ok) {
        setShowForm(false);
        setFormData({ title: '', description: '', trackingMethod: 'words', targetValue: '' });
        loadProjects(user.id);
      }
    } catch (error) {
      console.error('Error creating project:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      const response = await fetch(`/api/projects?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        loadProjects(user.id);
      }
    } catch (error) {
      console.error('Error deleting project:', error);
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
          <h1 className="text-4xl font-bold text-bear-900 dark:text-white">My Projects</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
            <Plus size={20} /> New Project
          </button>
        </div>

        {showForm && (
          <div className="card mb-8">
            <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-4">Create New Project</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-bear-700 dark:text-bear-300 mb-2">
                  Project Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field"
                  required
                  placeholder="My Novel"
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
                  placeholder="A thrilling adventure story..."
                />
              </div>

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
                  Target Value (Optional)
                </label>
                <input
                  type="number"
                  value={formData.targetValue}
                  onChange={(e) => setFormData({ ...formData, targetValue: e.target.value })}
                  className="input-field"
                  placeholder="50000"
                />
              </div>

              <div className="flex gap-3">
                <button type="submit" className="btn-primary">Create Project</button>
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
          {projects.map((project) => (
            <div key={project.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-xl text-bear-900 dark:text-white">{project.title}</h3>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <p className="text-bear-600 dark:text-bear-400 mb-4">{project.description}</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-bear-600 dark:text-bear-400 capitalize">
                    Tracking: {project.trackingMethod}
                  </span>
                  <span className="font-semibold text-bear-900 dark:text-white">
                    {project.currentValue.toLocaleString()}
                    {project.targetValue && ` / ${project.targetValue.toLocaleString()}`}
                  </span>
                </div>
                {project.targetValue && (
                  <div className="w-full bg-bear-200 dark:bg-bear-700 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${Math.min((project.currentValue / project.targetValue) * 100, 100)}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {projects.length === 0 && !showForm && (
          <div className="card text-center py-12">
            <p className="text-xl text-bear-600 dark:text-bear-400 mb-4">
              No projects yet. Create your first writing project!
            </p>
            <button onClick={() => setShowForm(true)} className="btn-primary">
              Create Your First Project
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
