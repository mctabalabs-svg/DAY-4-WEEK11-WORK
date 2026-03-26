import React from 'react';
import { useNotificationStore } from '../store/NotificationStore';

const Demo = () => {
  const { addNotification } = useNotificationStore();

  return (
    <div style={{ marginTop: '5rem', textAlign: 'center' }}>
      <button
        onClick={() => addNotification('Operation successful!', 'success')}
        style={styles.button}
      >
        Show Success
      </button>
      <button
        onClick={() => addNotification('Something went wrong!', 'error')}
        style={{ ...styles.button, backgroundColor: '#f44336' }}
      >
        Show Error
      </button>
    </div>
  );
};

const styles = {
  button: {
    margin: '0 1rem',
    padding: '0.8rem 1.5rem',
    border: 'none',
    borderRadius: '5px',
    backgroundColor: '#4caf50',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '1rem'
  }
};

export default Demo;
