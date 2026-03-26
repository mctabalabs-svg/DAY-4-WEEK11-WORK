import React, { useEffect } from 'react';
import { useNotificationStore } from '../store/NotificationStore'; // ✅ matches file name

const Notification = () => {
  const { notifications, removeNotification } = useNotificationStore();

  useEffect(() => {
    notifications.forEach((n) => {
      const timer = setTimeout(() => {
        removeNotification(n.id);
      }, 3000);
      return () => clearTimeout(timer);
    });
  }, [notifications, removeNotification]);

  return (
    <div style={styles.container}>
      {notifications.map((n) => (
        <div
          key={n.id}
          style={{
            ...styles.notification,
            ...(n.type === 'success' ? styles.success : styles.error)
          }}
        >
          <span>{n.message}</span>
          <button style={styles.close} onClick={() => removeNotification(n.id)}>×</button>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    top: '1rem',
    right: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    zIndex: 1000
  },
  notification: {
    padding: '1rem',
    borderRadius: '5px',
    color: '#fff',
    minWidth: '200px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
    animation: 'fadeIn 0.3s ease'
  },
  success: {
    backgroundColor: '#4caf50'
  },
  error: {
    backgroundColor: '#f44336'
  },
  close: {
    background: 'transparent',
    border: 'none',
    color: '#fff',
    fontSize: '1.2rem',
    cursor: 'pointer'
  }
};

export default Notification;
