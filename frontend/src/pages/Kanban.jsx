import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../hooks/useSocket';
import api from '../utils/api';
import '../styles/Kanban.css';

const TASK_STATUSES = {
  TODO: 'TODO',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED'
};

const STATUS_LABELS = {
  TODO: 'To do',
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed'
};

const STATUS_COLORS = {
  TODO: '#B4B2A9',
  IN_PROGRESS: '#EF9F27',
  COMPLETED: '#1D9E75'
};

const PRIORITY_CONFIG = {
  HIGH: { label: 'High', bg: '#FCEBEB', color: '#A32D2D' },
  MEDIUM: { label: 'Medium', bg: '#FAEEDA', color: '#854F0B' },
  LOW: { label: 'Low', bg: '#EAF3DE', color: '#3B6D11' },
};

const ASSIGNEE_AVATARS = [
  { initials: 'AK', bg: '#EEEDFE', color: '#534AB7' },
  { initials: 'SR', bg: '#E1F5EE', color: '#0F6E56' },
  { initials: 'PM', bg: '#FAEEDA', color: '#854F0B' },
];

function isOverdue(dueDate) {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date();
}

function formatDueDate(dueDate) {
  if (!dueDate) return '';
  const d = new Date(dueDate);
  const month = d.toLocaleString('default', { month: 'short' });
  return `${month} ${d.getDate()}`;
}

export default function Kanban() {
  const { projectId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { on, off, emit, isConnected } = useSocket(user?.id, projectId);

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState({
    [TASK_STATUSES.TODO]: [],
    [TASK_STATUSES.IN_PROGRESS]: [],
    [TASK_STATUSES.COMPLETED]: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showInlineForm, setShowInlineForm] = useState(null); // which column
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'MEDIUM'
  });

  useEffect(() => {
    fetchProjectAndTasks();
  }, [projectId]);

  // Socket.io event listeners
  useEffect(() => {
    if (!isConnected) return;

    on('task_created', (data) => {
      setTasks(prev => {
        const taskExists = prev[data.task.status]?.some(t => t.id === data.task.id);
        if (taskExists) return prev;
        return {
          ...prev,
          [data.task.status]: [...(prev[data.task.status] || []), data.task]
        };
      });
    });

    on('task_updated', (data) => {
      setTasks(prev => {
        const newTasks = JSON.parse(JSON.stringify(prev));
        for (let status of Object.values(TASK_STATUSES)) {
          const taskIndex = newTasks[status].findIndex(t => t.id === data.task_id);
          if (taskIndex !== -1) {
            newTasks[status][taskIndex] = {
              ...newTasks[status][taskIndex],
              ...data.updates
            };
            break;
          }
        }
        return newTasks;
      });
    });

    on('task_status_changed', (data) => {
      setTasks(prev => {
        const newTasks = JSON.parse(JSON.stringify(prev));
        let movedTask = null;
        for (let status of Object.values(TASK_STATUSES)) {
          const taskIndex = newTasks[status].findIndex(t => t.id === data.task_id);
          if (taskIndex !== -1) {
            movedTask = newTasks[status].splice(taskIndex, 1)[0];
            break;
          }
        }
        if (movedTask) {
          movedTask.status = data.status;
          newTasks[data.status].push(movedTask);
        }
        return newTasks;
      });
    });

    on('task_deleted', (data) => {
      setTasks(prev => {
        const newTasks = JSON.parse(JSON.stringify(prev));
        for (let status of Object.values(TASK_STATUSES)) {
          newTasks[status] = newTasks[status].filter(t => t.id !== data.task_id);
        }
        return newTasks;
      });
    });

    on('user_joined', (data) => {
      console.log('User joined:', data);
    });

    on('user_left', (data) => {
      console.log('User left:', data);
    });

    return () => {
      off('task_created');
      off('task_updated');
      off('task_status_changed');
      off('task_deleted');
      off('user_joined');
      off('user_left');
    };
  }, [isConnected, on, off]);

  const fetchProjectAndTasks = async () => {
    try {
      setLoading(true);
      const projectRes = await api.get(`/projects/${projectId}`);
      setProject(projectRes.data);

      const tasksRes = await api.get(`/tasks/project/${projectId}`);
      const tasksData = tasksRes.data || [];

      const organized = {
        [TASK_STATUSES.TODO]: [],
        [TASK_STATUSES.IN_PROGRESS]: [],
        [TASK_STATUSES.COMPLETED]: []
      };

      tasksData.forEach(task => {
        if (organized[task.status]) {
          organized[task.status].push(task);
        }
      });

      setTasks(organized);
      setError('');
    } catch (err) {
      setError('Failed to load project or tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e, targetStatus = 'TODO') => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    try {
      const response = await api.post(`/tasks/${projectId}`, {
        title: formData.title,
        description: formData.description || null,
        priority: formData.priority,
        status: targetStatus
      });

      const newTask = response.data;
      setTasks(prev => ({
        ...prev,
        [targetStatus]: [...prev[targetStatus], newTask]
      }));

      emit('task_created', {
        project_id: projectId,
        task: newTask
      });

      setFormData({ title: '', description: '', priority: 'MEDIUM' });
      setShowInlineForm(null);
      setError('');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create task');
    }
  };

  const handleDeleteTask = async (taskId, status) => {
    if (window.confirm('Delete this task?')) {
      try {
        await api.delete(`/tasks/${taskId}`);
        emit('task_deleted', {
          project_id: projectId,
          task_id: taskId
        });
        setTasks(prev => ({
          ...prev,
          [status]: prev[status].filter(t => t.id !== taskId)
        }));
      } catch (err) {
        setError('Failed to delete task');
      }
    }
  };

  const handleDragEnd = async (result) => {
    const { source, destination } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const sourceStatus = source.droppableId;
    const destStatus = destination.droppableId;
    const draggedTask = tasks[sourceStatus][source.index];

    if (sourceStatus !== destStatus) {
      try {
        await api.patch(`/tasks/${draggedTask.id}/status`, { status: destStatus });
        emit('task_status_changed', {
          project_id: projectId,
          task_id: draggedTask.id,
          status: destStatus
        });
      } catch (err) {
        setError('Failed to update task status');
        return;
      }
    }

    const newTasks = JSON.parse(JSON.stringify(tasks));
    const [movedTask] = newTasks[sourceStatus].splice(source.index, 1);
    newTasks[destStatus].splice(destination.index, 0, movedTask);
    movedTask.status = destStatus;
    setTasks(newTasks);
  };

  if (loading) {
    return (
      <div className="kanban-loading">
        <p>Loading board...</p>
      </div>
    );
  }

  return (
    <div className="kanban-board-wrapper">
      {error && <div className="kanban-error">{error}</div>}

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="kanban-board">
          {Object.values(TASK_STATUSES).map(status => (
            <Droppable key={status} droppableId={status}>
              {(provided, snapshot) => (
                <div
                  className={`kanban-column ${snapshot.isDraggingOver ? 'kanban-column--drag-over' : ''}`}
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                >
                  {/* Column header */}
                  <div className="column-header">
                    <div
                      className="column-stripe"
                      style={{ backgroundColor: STATUS_COLORS[status] }}
                    />
                    <span className="column-title">{STATUS_LABELS[status]}</span>
                    <span className="column-count">{tasks[status].length}</span>
                  </div>

                  {/* Task cards */}
                  <div className="column-tasks">
                    {tasks[status].map((task, index) => {
                      const isCompleted = status === TASK_STATUSES.COMPLETED;
                      const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.MEDIUM;
                      const overdue = isOverdue(task.due_date);
                      const assigneeAvatar = ASSIGNEE_AVATARS[index % ASSIGNEE_AVATARS.length];

                      return (
                        <Draggable key={task.id} draggableId={String(task.id)} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`task-card ${isCompleted ? 'task-card--completed' : ''} ${snapshot.isDragging ? 'task-card--dragging' : ''}`}
                            >
                              {/* Top row: title + priority */}
                              <div className="card-top">
                                <span className={`card-title ${isCompleted ? 'card-title--done' : ''}`}>
                                  {task.title}
                                </span>
                                <span
                                  className="card-priority"
                                  style={{ backgroundColor: isCompleted ? '#E1F5EE' : priority.bg, color: isCompleted ? '#1D9E75' : priority.color }}
                                >
                                  {isCompleted ? 'Done' : priority.label}
                                </span>
                              </div>

                              {/* Description */}
                              {task.description && (
                                <p className="card-description">{task.description}</p>
                              )}

                              {/* Progress bar (in-progress only) */}
                              {status === TASK_STATUSES.IN_PROGRESS && (
                                <div className="card-progress">
                                  <div className="card-progress-fill" style={{ width: '60%' }} />
                                </div>
                              )}

                              {/* Footer: due date + avatars */}
                              <div className="card-footer">
                                {task.due_date ? (
                                  <span className={`card-due ${overdue ? 'card-due--overdue' : ''}`}>
                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.2">
                                      <circle cx="5" cy="5" r="4" />
                                      <path d="M5 3V5.5L6.5 6.5" />
                                    </svg>
                                    {formatDueDate(task.due_date)}
                                  </span>
                                ) : <span />}
                                <div className="card-avatars">
                                  <div
                                    className="card-avatar"
                                    style={{ backgroundColor: assigneeAvatar.bg, color: assigneeAvatar.color }}
                                  >
                                    {assigneeAvatar.initials}
                                  </div>
                                </div>
                              </div>

                              {/* Delete button (visible on hover via CSS) */}
                              <button
                                className="card-delete"
                                onClick={(e) => { e.stopPropagation(); handleDeleteTask(task.id, status); }}
                                title="Delete task"
                              >
                                ×
                              </button>
                            </div>
                          )}
                        </Draggable>
                      );
                    })}
                    {provided.placeholder}
                  </div>

                  {/* Add task ghost button */}
                  {showInlineForm === status ? (
                    <form className="inline-task-form" onSubmit={(e) => handleCreateTask(e, status)}>
                      <input
                        type="text"
                        placeholder="Task title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        autoFocus
                      />
                      <textarea
                        placeholder="Task description (optional)"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="inline-task-description"
                        rows="2"
                      />
                      <select
                        value={formData.priority}
                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                      >
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                      </select>
                      <div className="inline-form-actions">
                        <button type="submit" className="inline-form-submit">Add</button>
                        <button type="button" className="inline-form-cancel" onClick={() => setShowInlineForm(null)}>Cancel</button>
                      </div>
                    </form>
                  ) : (
                    <button
                      className="add-task-ghost"
                      onClick={() => setShowInlineForm(status)}
                    >
                      <span>+</span> Add task
                    </button>
                  )}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
