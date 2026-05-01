import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/tasks/my-tasks');
        const tasks = response.data;

        const totalTasks = tasks.length;
        const completedTasks = tasks.filter((t) => t.status === 'COMPLETED').length;
        const inProgressTasks = tasks.filter((t) => t.status === 'IN_PROGRESS').length;
        const todoTasks = tasks.filter((t) => t.status === 'TODO').length;
        const overdueTasks = tasks.filter((t) => {
          if (!t.due_date) return false;
          return new Date(t.due_date) < new Date() && t.status !== 'COMPLETED';
        }).length;

        setStats({
          total: totalTasks,
          completed: completedTasks,
          inProgress: inProgressTasks,
          todo: todoTasks,
          overdue: overdueTasks,
          tasks,
        });
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="dashboard-view">
      {loading ? (
        <div className="dashboard-loading">Loading your tasks...</div>
      ) : stats ? (
        <>
          <div className="dashboard-greeting">
            <h1>Welcome back, {user?.username}</h1>
            <p>Here's what's happening with your tasks</p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total tasks</div>
            </div>
            <div className="stat-card stat-card--todo">
              <div className="stat-value">{stats.todo}</div>
              <div className="stat-label">To do</div>
            </div>
            <div className="stat-card stat-card--progress">
              <div className="stat-value">{stats.inProgress}</div>
              <div className="stat-label">In progress</div>
            </div>
            <div className="stat-card stat-card--done">
              <div className="stat-value">{stats.completed}</div>
              <div className="stat-label">Completed</div>
            </div>
            {stats.overdue > 0 && (
              <div className="stat-card stat-card--overdue">
                <div className="stat-value">{stats.overdue}</div>
                <div className="stat-label">Overdue</div>
              </div>
            )}
          </div>

          <div className="dashboard-tasks">
            <h2>Your tasks</h2>
            {stats.tasks.length === 0 ? (
              <p className="empty-state">No tasks assigned to you yet. Head to a project board to get started.</p>
            ) : (
              <div className="task-grid">
                {stats.tasks.map((task) => {
                  const isOverdue = task.due_date && new Date(task.due_date) < new Date() && task.status !== 'COMPLETED';
                  return (
                    <div key={task.id} className={`dash-task-card ${isOverdue ? 'dash-task-card--overdue' : ''}`}>
                      <div className="dash-task-top">
                        <span className="dash-task-title">{task.title}</span>
                        <span className={`dash-task-priority priority-${task.priority.toLowerCase()}`}>
                          {task.priority}
                        </span>
                      </div>
                      {task.description && (
                        <p className="dash-task-desc">{task.description}</p>
                      )}
                      <div className="dash-task-bottom">
                        <span className={`dash-task-status status-${task.status.toLowerCase()}`}>
                          {task.status.replace('_', ' ')}
                        </span>
                        {task.due_date && (
                          <span className={`dash-task-due ${isOverdue ? 'due-overdue' : ''}`}>
                            {new Date(task.due_date).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="dashboard-loading">Failed to load tasks</div>
      )}
    </div>
  );
};

export default Dashboard;
