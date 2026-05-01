import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';

const ACTION_COLORS = {
  status_changed: 'var(--primary)',
  created: 'var(--primary)',
  updated: 'var(--primary)',
  moved: 'var(--primary)',
  added: 'var(--purple)',
  assigned: 'var(--purple)',
  removed: 'var(--red)',
  deleted: 'var(--red)',
  priority_changed: 'var(--amber)',
};

const MEMBER_AVATARS = [
  { initials: 'AK', bg: 'var(--purple-light)', color: 'var(--purple-dark)' },
  { initials: 'SR', bg: 'var(--primary-light)', color: 'var(--primary-dark)' },
  { initials: 'PM', bg: 'var(--amber-light)', color: 'var(--amber-dark)' },
];

function formatTime(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;

  if (diff < 60000) return 'just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  if (diff < 604800000) return `${Math.floor(diff / 86400000)}d ago`;
  return date.toLocaleDateString();
}

function getActionText(activity) {
  const action = activity.action;
  const entity = activity.entity_type?.toLowerCase() || 'item';

  switch (action) {
    case 'created': return `created a ${entity}`;
    case 'updated': return `updated a ${entity}`;
    case 'deleted': return `deleted a ${entity}`;
    case 'status_changed': return `moved a ${entity}`;
    case 'added': return `was added to project`;
    case 'removed': return `was removed from project`;
    default: return `${action} ${entity}`;
  }
}

export default function RightPanel() {
  const { projectId } = useParams();
  const [activities, setActivities] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!projectId) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch activities
        try {
          const actRes = await api.get(`/projects/${projectId}/activities`, {
            params: { limit: 10 }
          });
          setActivities(actRes.data || []);
        } catch {
          setActivities([]);
        }

        // Fetch project members
        try {
          const projRes = await api.get(`/projects/${projectId}`);
          setMembers(projRes.data?.project_members || []);
        } catch {
          setMembers([]);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [projectId]);

  return (
    <aside className="right-panel">
      {/* Activity Feed */}
      <div className="right-section">
        <h4 className="right-section-title">Activity</h4>
        {loading ? (
          <p style={{ fontSize: '11px', color: 'var(--text-tertiary)', padding: '8px 0' }}>Loading...</p>
        ) : activities.length === 0 ? (
          <p style={{ fontSize: '11px', color: 'var(--text-tertiary)', padding: '8px 0' }}>No activity yet</p>
        ) : (
          <div className="activity-timeline">
            {activities.slice(0, 8).map((activity, index) => {
              const dotColor = ACTION_COLORS[activity.action] || 'var(--text-tertiary)';
              return (
                <div key={activity.id} className="timeline-item">
                  <div className="timeline-dot-col">
                    <div className="timeline-dot" style={{ backgroundColor: dotColor }} />
                    {index < activities.length - 1 && <div className="timeline-connector" />}
                  </div>
                  <div className="timeline-content">
                    <span className="timeline-actor">User</span>
                    <span className="timeline-action">{getActionText(activity)}</span>
                    <span className="timeline-time">{formatTime(activity.created_at)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Team Members */}
      <div className="right-section right-section--members">
        <span className="micro-label">Members</span>
        <div className="members-list-compact">
          {members.length === 0 ? (
            <p style={{ fontSize: '11px', color: 'var(--text-tertiary)', padding: '8px 0' }}>No members</p>
          ) : (
            members.map((member, index) => {
              const avatar = MEMBER_AVATARS[index % MEMBER_AVATARS.length];
              const isAdmin = member.role === 'ADMIN';
              return (
                <div key={member.id} className="member-row">
                  <div
                    className="member-avatar-sm"
                    style={{ backgroundColor: avatar.bg, color: avatar.color }}
                  >
                    {member.user?.username?.slice(0, 2).toUpperCase() || avatar.initials}
                  </div>
                  <span className="member-name-sm">{member.user?.username || 'Unknown'}</span>
                  <span
                    className={`member-tag ${isAdmin ? 'member-tag--admin' : 'member-tag--member'}`}
                  >
                    {isAdmin ? 'Admin' : 'Member'}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </aside>
  );
}
