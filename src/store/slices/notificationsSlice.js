import { createSlice } from "@reduxjs/toolkit";
import { INITIAL_NOTIFICATIONS } from "@/data/mockData";

const notificationsSlice = createSlice({
  name: "notifications",
  initialState: { items: INITIAL_NOTIFICATIONS },
  reducers: {
    pushNotification(state, action) {
      state.items.unshift({
        id: `n${Date.now()}`,
        group: "Today",
        read: false,
        time: "just now",
        ...action.payload,
      });
    },
    markRead(state, action) {
      const n = state.items.find((x) => x.id === action.payload);
      if (n) n.read = true;
    },
    markAllRead(state) {
      state.items.forEach((n) => (n.read = true));
    },
  },
});

export const { pushNotification, markRead, markAllRead } = notificationsSlice.actions;
export const selectNotifications = (s) => s.notifications.items;
export const selectUnreadCount = (s) =>
  s.notifications.items.filter((n) => !n.read).length;
export default notificationsSlice.reducer;
