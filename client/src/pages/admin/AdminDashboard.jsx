import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import toast from 'react-hot-toast';
import {
  Inbox,
  Briefcase,
  User,
  LogOut,
  Trash2,
  CheckCircle,
  Eye,
  Plus,
  RefreshCw,
  Search,
  ExternalLink,
  Save,
  Loader2,
  Award
} from 'lucide-react';

export const AdminDashboard = () => {
  const { isAuthenticated, loading: authLoading, logout, admin } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('inbox');
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Project form modal state
  const [isEditingProject, setIsEditingProject] = useState(false);
  const [editingProject, setEditingProject] = useState({
    title: '',
    slug: '',
    shortDescription: '',
    longDescription: '',
    category: 'fullstack',
    liveUrl: '',
    githubUrl: '',
    features: '',
    techStack: '',
    featured: false,
    status: 'live'
  });

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, authLoading, navigate]);

  // Certificate form modal state
  const [isEditingCertificate, setIsEditingCertificate] = useState(false);
  const [editingCertificate, setEditingCertificate] = useState({
    title: '',
    program: '',
    issuer: '',
    awardType: 'Certificate of Appreciation',
    recipient: 'Puja Davghat',
    issueDate: '',
    location: 'Pune, India',
    description: '',
    signatories: '',
    tags: '',
    category: 'Scholarship & Mentoring',
    imageUrl: '',
    order: 1
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [msgRes, projRes, profRes, certRes] = await Promise.all([
        api.get('/admin/messages'),
        api.get('/projects'),
        api.get('/profile'),
        api.get('/certificates')
      ]);

      if (msgRes.success) setMessages(msgRes.data.messages || []);
      if (projRes.success) setProjects(projRes.data || []);
      if (profRes.success) setProfile(profRes.data || {});
      if (certRes.success) setCertificates(certRes.data || []);
    } catch (err) {
      toast.error('Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  // Message actions
  const toggleMessageRead = async (id, currentStatus) => {
    try {
      const res = await api.patch(`/admin/messages/${id}/read`, { isRead: !currentStatus });
      if (res.success) {
        setMessages((prev) =>
          prev.map((m) => (m._id === id ? { ...m, isRead: !currentStatus } : m))
        );
        toast.success('Message updated');
      }
    } catch (err) {
      toast.error('Could not update status');
    }
  };

  const deleteMessage = async (id) => {
    if (!window.confirm('Delete this message permanently?')) return;
    try {
      const res = await api.delete(`/admin/messages/${id}`);
      if (res.success) {
        setMessages((prev) => prev.filter((m) => m._id !== id));
        toast.success('Message removed');
      }
    } catch (err) {
      toast.error('Failed to delete message');
    }
  };

  // Project save action
  const handleSaveProject = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...editingProject,
        features: Array.isArray(editingProject.features)
          ? editingProject.features
          : editingProject.features.split('\n').filter((f) => f.trim() !== ''),
        techStack: Array.isArray(editingProject.techStack)
          ? editingProject.techStack
          : editingProject.techStack.split(',').map((t) => t.trim())
      };

      if (editingProject._id) {
        const res = await api.put(`/admin/projects/${editingProject._id}`, payload);
        if (res.success) {
          toast.success('Project updated');
          setIsEditingProject(false);
          fetchData();
        }
      } else {
        const res = await api.post('/admin/projects', payload);
        if (res.success) {
          toast.success('Project created');
          setIsEditingProject(false);
          fetchData();
        }
      }
    } catch (err) {
      toast.error(err.message || 'Failed to save project');
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      const res = await api.delete(`/admin/projects/${id}`);
      if (res.success) {
        toast.success('Project deleted');
        setProjects((prev) => prev.filter((p) => p._id !== id));
      }
    } catch (err) {
      toast.error('Could not delete project');
    }
  };

  // Certificate handlers
  const handleOpenCertificateModal = (cert = null) => {
    if (cert) {
      setEditingCertificate({
        _id: cert._id,
        title: cert.title || '',
        program: cert.program || '',
        issuer: cert.issuer || '',
        awardType: cert.awardType || 'Certificate of Appreciation',
        recipient: cert.recipient || 'Puja Davghat',
        issueDate: cert.issueDate || '',
        location: cert.location || 'Pune, India',
        description: cert.description || '',
        signatories: Array.isArray(cert.signatories) ? cert.signatories.join(', ') : '',
        tags: Array.isArray(cert.tags) ? cert.tags.join(', ') : '',
        category: cert.category || 'Scholarship & Mentoring',
        imageUrl: cert.imageUrl || '',
        order: cert.order || 1
      });
    } else {
      setEditingCertificate({
        title: '',
        program: '',
        issuer: '',
        awardType: 'Certificate of Appreciation',
        recipient: 'Puja Davghat',
        issueDate: '',
        location: 'Pune, India',
        description: '',
        signatories: '',
        tags: '',
        category: 'Scholarship & Mentoring',
        imageUrl: '',
        order: (certificates.length || 0) + 1
      });
    }
    setIsEditingCertificate(true);
  };

  const handleSaveCertificate = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...editingCertificate,
        signatories: editingCertificate.signatories
          ? editingCertificate.signatories.split(',').map((s) => s.trim()).filter(Boolean)
          : [],
        tags: editingCertificate.tags
          ? editingCertificate.tags.split(',').map((s) => s.trim()).filter(Boolean)
          : [],
        order: Number(editingCertificate.order) || 1
      };

      if (editingCertificate._id) {
        const res = await api.put(`/admin/certificates/${editingCertificate._id}`, payload);
        if (res.success) {
          toast.success('Certificate updated');
          setCertificates((prev) =>
            prev.map((c) => (c._id === editingCertificate._id ? res.data : c))
          );
        }
      } else {
        const res = await api.post('/admin/certificates', payload);
        if (res.success) {
          toast.success('Certificate added');
          setCertificates((prev) => [...prev, res.data]);
        }
      }
      setIsEditingCertificate(false);
    } catch (err) {
      toast.error('Failed to save certificate');
    }
  };

  const handleDeleteCertificate = async (id) => {
    if (!window.confirm('Are you sure you want to delete this certificate?')) return;
    try {
      const res = await api.delete(`/admin/certificates/${id}`);
      if (res.success) {
        toast.success('Certificate deleted');
        setCertificates((prev) => prev.filter((c) => c._id !== id));
      }
    } catch (err) {
      toast.error('Could not delete certificate');
    }
  };

  // Profile save action
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/admin/profile', profile);
      if (res.success) {
        toast.success('Profile updated successfully');
      }
    } catch (err) {
      toast.error('Failed to update profile');
    }
  };

  if (authLoading || (!isAuthenticated && loading)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-brand-600" />
      </div>
    );
  }

  const filteredMessages = messages.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-surface-light dark:bg-surface-dark text-slate-900 dark:text-white transition-colors">
      {/* Top Navbar */}
      <header className="glass-panel border-b border-slate-200 dark:border-slate-800 py-3.5 px-4 sm:px-8 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="font-heading font-bold text-lg text-brand-600 dark:text-brand-400">
              Puja.dev
            </Link>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 font-semibold">
              Admin Portal
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="hidden sm:inline text-slate-500">{admin?.email}</span>
            <Link
              to="/"
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              View Site
            </Link>
            <button
              onClick={() => {
                logout();
                navigate('/admin/login');
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 font-semibold hover:bg-red-500/20"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
          <button
            onClick={() => setActiveTab('inbox')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'inbox'
                ? 'bg-brand-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Inbox className="w-4 h-4" />
            <span>Messages ({messages.filter((m) => !m.isRead).length} new)</span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'projects'
                ? 'bg-brand-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Projects ({projects.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('certificates')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'certificates'
                ? 'bg-brand-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Certificates ({certificates.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'profile'
                ? 'bg-brand-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile Content</span>
          </button>
        </div>

        {/* Tab 1: Messages Inbox */}
        {activeTab === 'inbox' && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="relative max-w-sm w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search messages by name or subject..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs focus:ring-2 focus:ring-brand-500/50"
                />
              </div>

              <button
                onClick={fetchData}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                title="Refresh messages"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            {filteredMessages.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center text-slate-400 text-sm">
                No messages found.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredMessages.map((msg) => (
                  <div
                    key={msg._id}
                    className={`glass-card rounded-2xl p-5 border transition-all ${
                      msg.isRead
                        ? 'border-slate-200/60 dark:border-slate-800/80 opacity-80'
                        : 'border-brand-500/40 bg-brand-500/5'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200/60 dark:border-slate-800/60">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900 dark:text-white">
                            {msg.name}
                          </span>
                          <span className="text-xs text-slate-400">&lt;{msg.email}&gt;</span>
                          {!msg.isRead && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-500 text-white">
                              NEW
                            </span>
                          )}
                        </div>
                        <h4 className="font-semibold text-xs text-brand-600 dark:text-brand-400 mt-0.5">
                          {msg.subject}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400">
                          {new Date(msg.createdAt).toLocaleDateString()}
                        </span>
                        <button
                          onClick={() => toggleMessageRead(msg._id, msg.isRead)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                          title={msg.isRead ? 'Mark as unread' : 'Mark as read'}
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteMessage(msg._id)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                          title="Delete message"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Projects Management */}
        {activeTab === 'projects' && (
          <div className="mt-6 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-heading font-bold text-lg">Manage Projects</h3>
              <button
                onClick={() => {
                  setEditingProject({
                    title: '',
                    slug: '',
                    shortDescription: '',
                    longDescription: '',
                    category: 'fullstack',
                    liveUrl: '',
                    githubUrl: '',
                    features: '',
                    techStack: '',
                    featured: false,
                    status: 'live'
                  });
                  setIsEditingProject(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-brand-600 text-white shadow hover:bg-brand-700"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((proj) => (
                <div
                  key={proj._id}
                  className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <span className="uppercase font-bold tracking-wider">{proj.category}</span>
                      <span>{proj.status}</span>
                    </div>
                    <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                      {proj.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                      {proj.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-xs">
                    <button
                      onClick={() => {
                        setEditingProject({
                          ...proj,
                          features: Array.isArray(proj.features) ? proj.features.join('\n') : '',
                          techStack: Array.isArray(proj.techStack) ? proj.techStack.join(', ') : ''
                        });
                        setIsEditingProject(true);
                      }}
                      className="font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                    >
                      Edit Project
                    </button>
                    <button
                      onClick={() => handleDeleteProject(proj._id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal for Add / Edit Project */}
            {isEditingProject && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
                <div className="relative w-full max-w-xl glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[90vh] overflow-y-auto">
                  <h3 className="font-heading font-bold text-lg mb-4">
                    {editingProject._id ? 'Edit Project' : 'Create New Project'}
                  </h3>

                  <form onSubmit={handleSaveProject} className="space-y-3 text-xs">
                    <div>
                      <label className="block font-semibold mb-1">Title</label>
                      <input
                        type="text"
                        required
                        value={editingProject.title}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, title: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Slug</label>
                      <input
                        type="text"
                        required
                        value={editingProject.slug}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, slug: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Short Description</label>
                      <input
                        type="text"
                        required
                        value={editingProject.shortDescription}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, shortDescription: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Long Description</label>
                      <textarea
                        rows={3}
                        value={editingProject.longDescription}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, longDescription: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold mb-1">Category</label>
                        <select
                          value={editingProject.category}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, category: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                        >
                          <option value="fullstack">Full-Stack</option>
                          <option value="ecommerce">E-commerce</option>
                          <option value="ai">AI</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-semibold mb-1">Status</label>
                        <select
                          value={editingProject.status}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, status: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                        >
                          <option value="live">Live</option>
                          <option value="coming-soon">Coming Soon</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold mb-1">Live URL</label>
                        <input
                          type="url"
                          value={editingProject.liveUrl}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, liveUrl: e.target.value })
                          }
                          placeholder="https://..."
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold mb-1">GitHub URL</label>
                        <input
                          type="url"
                          value={editingProject.githubUrl}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, githubUrl: e.target.value })
                          }
                          placeholder="https://github.com/..."
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Tech Stack (comma separated)</label>
                      <input
                        type="text"
                        value={editingProject.techStack}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, techStack: e.target.value })
                        }
                        placeholder="React.js, Node.js, MongoDB"
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Features (one per line)</label>
                      <textarea
                        rows={3}
                        value={editingProject.features}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, features: e.target.value })
                        }
                        placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-3 border-t">
                      <button
                        type="button"
                        onClick={() => setIsEditingProject(false)}
                        className="px-4 py-2 rounded-xl border text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-brand-600 text-white font-semibold text-xs"
                      >
                        Save Project
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab: Certificates Manager */}
        {activeTab === 'certificates' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold font-heading">Manage Certifications</h2>
                <p className="text-xs text-slate-500">
                  Add, update, or remove credentials, summer schools, and hackathon honors.
                </p>
              </div>

              <button
                onClick={() => handleOpenCertificateModal()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs shadow"
              >
                <Plus className="w-4 h-4" />
                <span>Add Certificate</span>
              </button>
            </div>

            {/* Certificate List Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {certificates.map((cert) => (
                <div
                  key={cert._id}
                  className="glass-card rounded-2xl p-4 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-3 bg-slate-100 dark:bg-slate-800">
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-semibold bg-white/90 dark:bg-slate-900/90 text-brand-600 dark:text-brand-400">
                        {cert.category}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {cert.issuer} • {cert.issueDate}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 line-clamp-2">
                      {cert.description}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-400">
                      Order: #{cert.order}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenCertificateModal(cert)}
                        className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold"
                        title="Edit Certificate"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCertificate(cert._id)}
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-500/10"
                        title="Delete Certificate"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Certificate Edit / Add Modal */}
            {isEditingCertificate && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
                <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-xl w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[90vh] overflow-y-auto">
                  <h3 className="text-lg font-bold font-heading mb-4">
                    {editingCertificate._id ? 'Edit Certificate' : 'Add New Certificate'}
                  </h3>

                  <form onSubmit={handleSaveCertificate} className="space-y-3.5 text-xs">
                    <div>
                      <label className="block font-semibold mb-1">Title</label>
                      <input
                        type="text"
                        required
                        value={editingCertificate.title}
                        onChange={(e) =>
                          setEditingCertificate({ ...editingCertificate, title: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold mb-1">Issuer / Organization</label>
                        <input
                          type="text"
                          required
                          value={editingCertificate.issuer}
                          onChange={(e) =>
                            setEditingCertificate({ ...editingCertificate, issuer: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Program / Initiative</label>
                        <input
                          type="text"
                          value={editingCertificate.program}
                          onChange={(e) =>
                            setEditingCertificate({ ...editingCertificate, program: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold mb-1">Category</label>
                        <select
                          value={editingCertificate.category}
                          onChange={(e) =>
                            setEditingCertificate({ ...editingCertificate, category: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                        >
                          <option value="Scholarship & Mentoring">Scholarship & Mentoring</option>
                          <option value="Engineering & Incubation">Engineering & Incubation</option>
                          <option value="Hackathons & Competitions">Hackathons & Competitions</option>
                          <option value="Technical Training">Technical Training</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-semibold mb-1">Award Type</label>
                        <input
                          type="text"
                          value={editingCertificate.awardType}
                          onChange={(e) =>
                            setEditingCertificate({ ...editingCertificate, awardType: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold mb-1">Issue Date</label>
                        <input
                          type="text"
                          required
                          value={editingCertificate.issueDate}
                          onChange={(e) =>
                            setEditingCertificate({ ...editingCertificate, issueDate: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Location</label>
                        <input
                          type="text"
                          value={editingCertificate.location}
                          onChange={(e) =>
                            setEditingCertificate({ ...editingCertificate, location: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Image URL / Path</label>
                      <input
                        type="text"
                        required
                        value={editingCertificate.imageUrl}
                        onChange={(e) =>
                          setEditingCertificate({ ...editingCertificate, imageUrl: e.target.value })
                        }
                        placeholder="/certificates/kiran-girls-scholarship-summer-school.jpg"
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Description / Citation</label>
                      <textarea
                        rows={3}
                        required
                        value={editingCertificate.description}
                        onChange={(e) =>
                          setEditingCertificate({ ...editingCertificate, description: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Signatories (comma separated)</label>
                      <input
                        type="text"
                        value={editingCertificate.signatories}
                        onChange={(e) =>
                          setEditingCertificate({ ...editingCertificate, signatories: e.target.value })
                        }
                        placeholder="Sonali Deshpande (Chairperson), Dr. Suresh Mali"
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Skill Tags (comma separated)</label>
                      <input
                        type="text"
                        value={editingCertificate.tags}
                        onChange={(e) =>
                          setEditingCertificate({ ...editingCertificate, tags: e.target.value })
                        }
                        placeholder="Technical Skills, Full Stack, Mentoring"
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-3 border-t">
                      <button
                        type="button"
                        onClick={() => setIsEditingCertificate(false)}
                        className="px-4 py-2 rounded-xl border text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-brand-600 text-white font-semibold text-xs"
                      >
                        Save Certificate
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Profile Editor */}
        {activeTab === 'profile' && profile && (
          <div className="mt-6 max-w-2xl glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
            <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-brand-500" />
              <span>Edit Profile Information</span>
            </h3>

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Headline</label>
                <input
                  type="text"
                  value={profile.headline || ''}
                  onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Summary (Hero)</label>
                <textarea
                  rows={2}
                  value={profile.summary || ''}
                  onChange={(e) => setProfile({ ...profile, summary: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">About Me (Full Story)</label>
                <textarea
                  rows={5}
                  value={profile.about || ''}
                  onChange={(e) => setProfile({ ...profile, about: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Location</label>
                  <input
                    type="text"
                    value={profile.location || ''}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Availability Badge Text</label>
                  <input
                    type="text"
                    value={profile.availabilityText || ''}
                    onChange={(e) => setProfile({ ...profile, availabilityText: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Email</label>
                  <input
                    type="email"
                    value={profile.email || ''}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">LinkedIn URL</label>
                  <input
                    type="url"
                    value={profile.linkedin || ''}
                    onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold bg-brand-600 hover:bg-brand-700 text-white shadow"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Changes</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
