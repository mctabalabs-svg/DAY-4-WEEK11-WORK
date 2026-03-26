import { create } from 'zustand';

let idCounter = 0;

export const useNotificationStore = create((set) => ({
  notifications: [],

  addNotification: (message, type) => {
    const id = ++idCounter;
    set((state) => ({
      notifications: [...state.notifications, { id, message, type }]
    }));
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id)
    }));
  }
})); 
