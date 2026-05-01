import { useEffect, useRef, useCallback } from 'react';
import io from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:8000';

/**
 * Custom hook for Socket.io connection management
 * @param {string} userId - Current user ID
 * @param {string} projectId - Current project ID (optional)
 * @returns {object} - Socket instance and helper methods
 */
export const useSocket = (userId, projectId = null) => {
  const socketRef = useRef(null);
  const eventListenersRef = useRef({});

  // Initialize socket connection
  useEffect(() => {
    if (!userId) return;

    // Create socket instance
    socketRef.current = io(SOCKET_URL, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      transports: ['websocket', 'polling'],
      auth: {
        token: localStorage.getItem('access_token'),
      },
    });

    // Handle connection
    socketRef.current.on('connect', () => {
      console.log('Socket connected:', socketRef.current.id);
      
      // Join project if specified
      if (projectId) {
        socketRef.current.emit('join_project', {
          user_id: userId,
          project_id: projectId,
        });
      }
    });

    // Handle disconnection
    socketRef.current.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    // Handle connection errors
    socketRef.current.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });

    return () => {
      // Clean up on unmount
      if (socketRef.current) {
        if (projectId) {
          socketRef.current.emit('leave_project', {
            user_id: userId,
            project_id: projectId,
          });
        }
        socketRef.current.disconnect();
      }
    };
  }, [userId, projectId]);

  // Function to subscribe to events
  const on = useCallback((event, callback) => {
    if (!socketRef.current) return;

    // Store listener for cleanup
    if (!eventListenersRef.current[event]) {
      eventListenersRef.current[event] = [];
    }
    eventListenersRef.current[event].push(callback);

    // Subscribe to event
    socketRef.current.on(event, callback);
  }, []);

  // Function to emit events
  const emit = useCallback((event, data) => {
    if (!socketRef.current) return;
    socketRef.current.emit(event, data);
  }, []);

  // Function to unsubscribe from events
  const off = useCallback((event, callback) => {
    if (!socketRef.current) return;
    socketRef.current.off(event, callback);

    // Remove from listeners storage
    if (eventListenersRef.current[event]) {
      eventListenersRef.current[event] = eventListenersRef.current[event].filter(
        (cb) => cb !== callback
      );
    }
  }, []);

  // Function to clear all listeners for an event
  const offAll = useCallback((event) => {
    if (!socketRef.current) return;
    socketRef.current.off(event);
    eventListenersRef.current[event] = [];
  }, []);

  return {
    socket: socketRef.current,
    on,
    emit,
    off,
    offAll,
    isConnected: socketRef.current?.connected || false,
  };
};

export default useSocket;
