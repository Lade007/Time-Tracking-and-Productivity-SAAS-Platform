import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Client } from '../../types';
import { v4 as uuidv4 } from 'uuid';

interface ClientsState {
  clients: Client[];
  loading: boolean;
  error: string | null;
}

const initialState: ClientsState = {
  clients: [],
  loading: false,
  error: null,
};

const clientsSlice = createSlice({
  name: 'clients',
  initialState,
  reducers: {
    fetchClientsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchClientsSuccess: (state, action: PayloadAction<Client[]>) => {
      state.clients = action.payload;
      state.loading = false;
    },
    fetchClientsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    addClient: (state, action: PayloadAction<Omit<Client, 'id' | 'createdAt' | 'updatedAt'>>) => {
      const now = new Date().toISOString();
      const newClient: Client = {
        ...action.payload,
        id: uuidv4(),
        createdAt: now,
        updatedAt: now,
      };
      state.clients.push(newClient);
    },
    updateClient: (state, action: PayloadAction<{ id: string; updates: Partial<Client> }>) => {
      const { id, updates } = action.payload;
      const clientIndex = state.clients.findIndex(client => client.id === id);
      if (clientIndex !== -1) {
        state.clients[clientIndex] = {
          ...state.clients[clientIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
      }
    },
    deleteClient: (state, action: PayloadAction<string>) => {
      state.clients = state.clients.filter(client => client.id !== action.payload);
    },
  },
});

export const {
  fetchClientsStart,
  fetchClientsSuccess,
  fetchClientsFailure,
  addClient,
  updateClient,
  deleteClient,
} = clientsSlice.actions;

export default clientsSlice.reducer;