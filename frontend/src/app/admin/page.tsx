'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  FolderKanban,
  Inbox,
  Loader2,
  LogOut,
  Plus,
  Star,
  Trash2,
} from 'lucide-react';
import {
  adminCreateProject,
  adminDeleteProject,
  adminFetchEnquiries,
  adminLogin,
  adminUpdateEnquiryStatus,
  adminUpdateProject,
  fetchProjects,
} from '@/lib/api';
import {
  INDUSTRY_LABELS,
  type Enquiry,
  type EnquiryStatus,
  type Industry,
  type Project,
} from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const TOKEN_KEY = 'angaar_admin_token';

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'projects' | 'enquiries'>('projects');
  const [projects, setProjects] = useState<Project[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState('');

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    industry: 'REAL_ESTATE' as Industry,
    summary: '',
    problem: '',
    solution: '',
    result: '',
    coverImageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    techStack: 'Next.js, TypeScript, Tailwind CSS',
    clientName: '',
    featured: false,
    isPublished: true,
  });

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null;
    if (saved) setToken(saved);
  }, []);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadDashboard = useCallback(async (authToken: string) => {
    setLoadingData(true);
    try {
      const [projRes, enqRes] = await Promise.all([
        fetchProjects({ limit: 50, token: authToken, includeUnpublished: true }),
        adminFetchEnquiries(authToken),
      ]);
      setProjects(projRes.items);
      setEnquiries(enqRes.data.items);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load admin data';
      if (msg.toLowerCase().includes('token') || msg.toLowerCase().includes('auth')) {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
      }
      showNotice(msg);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      loadDashboard(token);
    }
  }, [token, loadDashboard]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await adminLogin(email.trim(), password);
      localStorage.setItem(TOKEN_KEY, res.data.accessToken);
      setToken(res.data.accessToken);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    try {
      await adminCreateProject(token, {
        title: newProject.title,
        industry: newProject.industry,
        summary: newProject.summary,
        problem: newProject.problem,
        solution: newProject.solution,
        result: newProject.result,
        coverImage: { url: newProject.coverImageUrl },
        techStack: newProject.techStack
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        clientName: newProject.clientName,
        featured: newProject.featured,
        isPublished: newProject.isPublished,
        isSample: true,
      });
      showNotice('Project created!');
      setShowCreateForm(false);
      setNewProject({ ...newProject, title: '', summary: '', problem: '', solution: '', result: '' });
      loadDashboard(token);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Failed to create project');
    }
  };

  const toggleProjectField = async (
    proj: Project,
    field: 'featured' | 'isPublished'
  ) => {
    if (!token) return;
    try {
      await adminUpdateProject(token, proj._id, { [field]: !proj[field] });
      showNotice('Project updated');
      loadDashboard(token);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Update failed');
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!token) return;
    try {
      await adminDeleteProject(token, id);
      showNotice('Project deleted');
      loadDashboard(token);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    if (!token) return;
    try {
      await adminUpdateEnquiryStatus(token, id, status);
      showNotice(`Enquiry marked ${status}`);
      loadDashboard(token);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Status update failed');
    }
  };

  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 pt-24 pb-16">
        <div className="w-full max-w-md rounded-3xl border border-border bg-surface p-8 shadow-card">
          <span className="inline-block rounded-full bg-ember/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-ember-flame">
            Studio CMS
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-ink">Admin Sign In</h1>
          <p className="mt-2 text-sm text-ash">
            Manage portfolio case studies and review incoming client enquiries.
          </p>

          {authError && (
            <div className="mt-5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold uppercase tracking-wider text-ash">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@demo.com"
                className="mt-1.5 w-full rounded-xl border border-border bg-base px-4 py-3 text-sm text-ink focus:border-ember focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold uppercase tracking-wider text-ash">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-border bg-base px-4 py-3 text-sm text-ink focus:border-ember focus:outline-none"
              />
            </div>

            <Button type="submit" disabled={authLoading} className="w-full">
              {authLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 rounded-xl border border-border bg-base/70 p-4 text-xs text-ash">
            <p className="font-semibold text-ink">Seeded Demo Credentials:</p>
            <p className="mt-1">admin@demo.com / Admin@123</p>
            <button
              type="button"
              onClick={() => {
                setEmail('admin@demo.com');
                setPassword('Admin@123');
              }}
              className="mt-2 font-semibold text-ember-flame hover:underline"
            >
              Auto-fill demo credentials
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-3xl font-bold text-ink">Angaar Labs CMS</h1>
            <p className="mt-1 text-sm text-ash">
              Manage published case studies and incoming client leads.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {toast && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {toast}
              </span>
            )}
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('projects')}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition',
                activeTab === 'projects'
                  ? 'bg-ember text-white'
                  : 'border border-border bg-surface text-ash hover:text-ink'
              )}
            >
              <FolderKanban className="h-4 w-4" />
              Projects ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('enquiries')}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition',
                activeTab === 'enquiries'
                  ? 'bg-ember text-white'
                  : 'border border-border bg-surface text-ash hover:text-ink'
              )}
            >
              <Inbox className="h-4 w-4" />
              Enquiries ({enquiries.length})
            </button>
          </div>

          {activeTab === 'projects' && (
            <Button size="sm" onClick={() => setShowCreateForm((v) => !v)}>
              <Plus className="h-4 w-4" />
              {showCreateForm ? 'Close Form' : 'New Project'}
            </Button>
          )}
        </div>

        {loadingData && (
          <div className="mt-10 flex items-center gap-2 text-sm text-ash">
            <Loader2 className="h-4 w-4 animate-spin text-ember" />
            Syncing with API...
          </div>
        )}

        {/* Create Project Drawer */}
        {activeTab === 'projects' && showCreateForm && (
          <form
            onSubmit={handleCreateProject}
            className="mt-6 grid gap-4 rounded-2xl border border-ember/40 bg-surface p-6 sm:grid-cols-2"
          >
            <input
              required
              placeholder="Project Title"
              value={newProject.title}
              onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
              className="rounded-xl border border-border bg-base px-4 py-2.5 text-sm text-ink"
            />
            <select
              value={newProject.industry}
              onChange={(e) =>
                setNewProject({ ...newProject, industry: e.target.value as Industry })
              }
              className="rounded-xl border border-border bg-base px-4 py-2.5 text-sm text-ink"
            >
              {Object.entries(INDUSTRY_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
            <input
              required
              placeholder="Client Name (optional)"
              value={newProject.clientName}
              onChange={(e) => setNewProject({ ...newProject, clientName: e.target.value })}
              className="rounded-xl border border-border bg-base px-4 py-2.5 text-sm text-ink"
            />
            <input
              required
              placeholder="Cover Image URL"
              value={newProject.coverImageUrl}
              onChange={(e) => setNewProject({ ...newProject, coverImageUrl: e.target.value })}
              className="rounded-xl border border-border bg-base px-4 py-2.5 text-sm text-ink"
            />
            <input
              required
              placeholder="Short Summary (min 10 chars)"
              value={newProject.summary}
              onChange={(e) => setNewProject({ ...newProject, summary: e.target.value })}
              className="sm:col-span-2 rounded-xl border border-border bg-base px-4 py-2.5 text-sm text-ink"
            />
            <textarea
              required
              rows={2}
              placeholder="The Problem"
              value={newProject.problem}
              onChange={(e) => setNewProject({ ...newProject, problem: e.target.value })}
              className="rounded-xl border border-border bg-base px-4 py-2.5 text-sm text-ink"
            />
            <textarea
              required
              rows={2}
              placeholder="The Solution"
              value={newProject.solution}
              onChange={(e) => setNewProject({ ...newProject, solution: e.target.value })}
              className="rounded-xl border border-border bg-base px-4 py-2.5 text-sm text-ink"
            />
            <input
              required
              placeholder="Measurable Result"
              value={newProject.result}
              onChange={(e) => setNewProject({ ...newProject, result: e.target.value })}
              className="rounded-xl border border-border bg-base px-4 py-2.5 text-sm text-ink"
            />
            <input
              placeholder="Tech Stack (comma separated)"
              value={newProject.techStack}
              onChange={(e) => setNewProject({ ...newProject, techStack: e.target.value })}
              className="rounded-xl border border-border bg-base px-4 py-2.5 text-sm text-ink"
            />
            <div className="sm:col-span-2 flex justify-end">
              <Button type="submit">Publish Project</Button>
            </div>
          </form>
        )}

        {/* Projects List */}
        {activeTab === 'projects' && (
          <div className="mt-6 space-y-3">
            {projects.map((p) => (
              <div
                key={p._id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-ember/15 px-2.5 py-0.5 text-xs font-semibold text-ember-flame">
                      {INDUSTRY_LABELS[p.industry] || p.industry}
                    </span>
                    {!p.isPublished && (
                      <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs text-amber-300">
                        Draft
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">{p.title}</h3>
                  <p className="text-xs text-ash">{p.summary}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleProjectField(p, 'featured')}
                    title="Toggle featured"
                    className={cn(
                      'rounded-lg border p-2 transition',
                      p.featured
                        ? 'border-ember bg-ember/15 text-ember-flame'
                        : 'border-border text-ash hover:text-ink'
                    )}
                  >
                    <Star className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleProjectField(p, 'isPublished')}
                    title="Toggle published"
                    className="rounded-lg border border-border p-2 text-ash hover:text-ink"
                  >
                    {p.isPublished ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(p._id)}
                    title="Delete project"
                    className="rounded-lg border border-border p-2 text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Enquiries List */}
        {activeTab === 'enquiries' && (
          <div className="mt-6 space-y-4">
            {enquiries.length === 0 ? (
              <div className="rounded-2xl border border-border bg-surface p-10 text-center text-sm text-ash">
                No enquiries yet. Submit one from the Contact page to see it here.
              </div>
            ) : (
              enquiries.map((enq) => (
                <div
                  key={enq._id}
                  className="rounded-2xl border border-border bg-surface p-6"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-bold text-ink">{enq.name}</h3>
                        <span className="text-xs text-ash">({enq.email})</span>
                        {enq.company && (
                          <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-ash">
                            {enq.company}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs font-medium text-ember-flame">
                        {enq.service} · {enq.budget}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink/90">{enq.message}</p>
                    </div>

                    <select
                      value={enq.status}
                      onChange={(e) =>
                        handleStatusChange(enq._id, e.target.value as EnquiryStatus)
                      }
                      className="rounded-xl border border-border bg-base px-3 py-2 text-xs font-semibold text-ink focus:border-ember focus:outline-none"
                    >
                      <option value="NEW">NEW</option>
                      <option value="READ">READ</option>
                      <option value="REPLIED">REPLIED</option>
                      <option value="ARCHIVED">ARCHIVED</option>
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
