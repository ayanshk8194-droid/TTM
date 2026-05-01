import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationContext';
import api from '../utils/api';
import '../styles/Projects.css';

export default function Projects() {
  const { user } = useAuth();
  const { success, error: showError } = useNotifications();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await api.get('/projects');
      setProjects(response.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showError('Project name is required');
      return;
    }

    try {
      await api.post('/projects', {
        name: formData.name,
        description: formData.description || null
      });

      success('Project created successfully');
      setFormData({ name: '', description: '' });
      setShowForm(false);
      fetchProjects();
    } catch (err) {
      showError(err.response?.data?.detail || 'Failed to create project');
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await api.delete(`/projects/${projectId}`);
        success('Project deleted');
        fetchProjects();
      } catch (err) {
        showError(err.response?.data?.detail || 'Failed to delete project');
      }
    }
  };

  const PROJECT_COLORS = ['var(--primary)', 'var(--purple)', 'var(--amber)', 'var(--red)'];

  return (
    <div className="projects-view">
      <div className="projects-view-header">
        <h1>Projects</h1>
        <button className="btn-new-project" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New project'}
        </button>
      </div>

      {showForm && (
        <form className="project-create-form" onSubmit={handleCreateProject}>
          <div className="pf-group">
            <label>Project name</label>
            <input
              type="text"
              placeholder="e.g. Website Redesign"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              maxLength="255"
              autoFocus
            />
          </div>
          <div className="pf-group">
            <label>Description</label>
            <textarea
              placeholder="What is this project about?"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
            />
          </div>
          <div className="pf-actions">
            <button type="submit" className="pf-submit">Create project</button>
            <button type="button" className="pf-cancel" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="projects-loading">Loading projects...</p>
      ) : projects.length === 0 ? (
        <div className="projects-empty">
          <p>No projects yet. Create one to get started.</p>
        </div>
      ) : (
        <div className="projects-list">
          {projects.map((project, index) => {
            const dotColor = PROJECT_COLORS[index % PROJECT_COLORS.length];
            return (
              <div key={project.id} className="project-row">
                <div className="project-row-left">
                  <span className="project-color-dot" style={{ backgroundColor: dotColor }} />
                  <div className="project-row-info">
                    <span className="project-row-name">{project.name}</span>
                    {project.description && (
                      <span className="project-row-desc">{project.description}</span>
                    )}
                  </div>
                </div>
                <div className="project-row-meta">
                  <span className={`project-status-badge ${project.status?.toLowerCase()}`}>
                    {project.status || 'Active'}
                  </span>
                  <span className="project-row-date">
                    {new Date(project.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="project-row-actions">
                  <button className="proj-action-btn" onClick={() => navigate(`/projects/${project.id}/board`)}>
                    Board
                  </button>
                  <button className="proj-action-btn" onClick={() => navigate(`/projects/${project.id}`)}>
                    Details
                  </button>
                  <button className="proj-action-btn proj-action-btn--danger" onClick={() => handleDeleteProject(project.id)}>
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
