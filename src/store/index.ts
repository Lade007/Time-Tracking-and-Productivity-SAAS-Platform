import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import timeEntriesReducer from './slices/timeEntriesSlice';
import projectsReducer from './slices/projectsSlice';
import tasksReducer from './slices/tasksSlice';
import clientsReducer from './slices/clientsSlice';
import teamsReducer from './slices/teamsSlice';
import uiReducer from './slices/uiSlice';
import notificationsReducer from './slices/notificationsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    timeEntries: timeEntriesReducer,
    projects: projectsReducer,
    tasks: tasksReducer,
    clients: clientsReducer,
    teams: teamsReducer,
    ui: uiReducer,
    notifications: notificationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;