import React, { useState } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function TopBar({ projectName, isLive, onAddTask, onSearch }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');

  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : 'U';

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
    if (onSearch) onSearch(e.target.value);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <span className="topbar-project-name">{projectName || 'TaskFlow'}</span>
        <span className="topbar-status-badge">Active</span>
        <span className="topbar-live">
          <span className="live-dot" />
          <span className="live-text">{isLive !== false ? 'Live' : 'Offline'}</span>
        </span>
      </div>

      <div className="topbar-spacer" />

      <div className="topbar-right">
        <div className="topbar-search">
          <svg className="search-icon" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--text-tertiary)" strokeWidth="1.5">
            <circle cx="5" cy="5" r="4" />
            <path d="M8 8L11 11" />
          </svg>
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchValue}
            onChange={handleSearchChange}
          />
        </div>

        {onAddTask && (
          <button className="topbar-add-btn" onClick={onAddTask}>
            <span>+</span> Add task
          </button>
        )}

        <div className="topbar-avatar" onClick={handleLogout} title={`${user?.username} — Click to logout`}>
          {initials}
        </div>
      </div>
    </header>
  );
}
