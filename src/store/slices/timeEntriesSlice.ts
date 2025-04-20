import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TimeEntry } from '../../types';
import { v4 as uuidv4 } from 'uuid';

interface TimeEntriesState {
  entries: TimeEntry[];
  activeEntry: TimeEntry | null;
  loading: boolean;
  error: string | null;
}

const initialState: TimeEntriesState = {
  entries: [],
  activeEntry: null,
  loading: false,
  error: null,
};

const timeEntriesSlice = createSlice({
  name: 'timeEntries',
  initialState,
  reducers: {
    fetchEntriesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchEntriesSuccess: (state, action: PayloadAction<TimeEntry[]>) => {
      state.entries = action.payload;
      state.loading = false;
    },
    fetchEntriesFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    startTimer: (state, action: PayloadAction<Omit<TimeEntry, 'id' | 'startTime' | 'endTime' | 'duration' | 'isRunning' | 'createdAt' | 'updatedAt'>>) => {
      // Stop any currently running timer
      if (state.activeEntry) {
        const now = new Date().toISOString();
        const activeEntry = state.entries.find(entry => entry.id === state.activeEntry?.id);
        if (activeEntry) {
          activeEntry.isRunning = false;
          activeEntry.endTime = now;
          activeEntry.duration = activeEntry.duration + (new Date(now).getTime() - new Date(activeEntry.startTime).getTime()) / 1000;
          activeEntry.updatedAt = now;
        }
      }

      // Create a new timer
      const now = new Date().toISOString();
      const newEntry: TimeEntry = {
        ...action.payload,
        id: uuidv4(),
        startTime: now,
        duration: 0,
        isRunning: true,
        createdAt: now,
        updatedAt: now,
      };

      state.entries.push(newEntry);
      state.activeEntry = newEntry;
    },
    stopTimer: (state) => {
      if (state.activeEntry) {
        const now = new Date().toISOString();
        const activeEntry = state.entries.find(entry => entry.id === state.activeEntry?.id);
        if (activeEntry) {
          activeEntry.isRunning = false;
          activeEntry.endTime = now;
          activeEntry.duration = activeEntry.duration + (new Date(now).getTime() - new Date(activeEntry.startTime).getTime()) / 1000;
          activeEntry.updatedAt = now;
        }
        state.activeEntry = null;
      }
    },
    addEntry: (state, action: PayloadAction<Omit<TimeEntry, 'id' | 'createdAt' | 'updatedAt'>>) => {
      const now = new Date().toISOString();
      const newEntry: TimeEntry = {
        ...action.payload,
        id: uuidv4(),
        createdAt: now,
        updatedAt: now,
      };
      state.entries.push(newEntry);
    },
    updateEntry: (state, action: PayloadAction<{ id: string; updates: Partial<TimeEntry> }>) => {
      const { id, updates } = action.payload;
      const entryIndex = state.entries.findIndex(entry => entry.id === id);
      if (entryIndex !== -1) {
        state.entries[entryIndex] = {
          ...state.entries[entryIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        };

        // Update active entry if it's the one being updated
        if (state.activeEntry && state.activeEntry.id === id) {
          state.activeEntry = state.entries[entryIndex];
        }
      }
    },
    deleteEntry: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.entries = state.entries.filter(entry => entry.id !== id);
      
      // Clear active entry if it's the one being deleted
      if (state.activeEntry && state.activeEntry.id === id) {
        state.activeEntry = null;
      }
    },
  },
});

export const {
  fetchEntriesStart,
  fetchEntriesSuccess,
  fetchEntriesFailure,
  startTimer,
  stopTimer,
  addEntry,
  updateEntry,
  deleteEntry,
} = timeEntriesSlice.actions;

export default timeEntriesSlice.reducer;