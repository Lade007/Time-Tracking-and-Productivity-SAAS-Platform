import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Team } from '../../types';
import { v4 as uuidv4 } from 'uuid';

interface TeamsState {
  teams: Team[];
  loading: boolean;
  error: string | null;
}

const initialState: TeamsState = {
  teams: [],
  loading: false,
  error: null,
};

const teamsSlice = createSlice({
  name: 'teams',
  initialState,
  reducers: {
    fetchTeamsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchTeamsSuccess: (state, action: PayloadAction<Team[]>) => {
      state.teams = action.payload;
      state.loading = false;
    },
    fetchTeamsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    addTeam: (state, action: PayloadAction<Omit<Team, 'id' | 'createdAt' | 'updatedAt'>>) => {
      const now = new Date().toISOString();
      const newTeam: Team = {
        ...action.payload,
        id: uuidv4(),
        createdAt: now,
        updatedAt: now,
      };
      state.teams.push(newTeam);
    },
    updateTeam: (state, action: PayloadAction<{ id: string; updates: Partial<Team> }>) => {
      const { id, updates } = action.payload;
      const teamIndex = state.teams.findIndex(team => team.id === id);
      if (teamIndex !== -1) {
        state.teams[teamIndex] = {
          ...state.teams[teamIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
      }
    },
    deleteTeam: (state, action: PayloadAction<string>) => {
      state.teams = state.teams.filter(team => team.id !== action.payload);
    },
    addTeamMember: (state, action: PayloadAction<{ teamId: string; userId: string }>) => {
      const { teamId, userId } = action.payload;
      const teamIndex = state.teams.findIndex(team => team.id === teamId);
      if (teamIndex !== -1 && !state.teams[teamIndex].members.includes(userId)) {
        state.teams[teamIndex].members.push(userId);
        state.teams[teamIndex].updatedAt = new Date().toISOString();
      }
    },
    removeTeamMember: (state, action: PayloadAction<{ teamId: string; userId: string }>) => {
      const { teamId, userId } = action.payload;
      const teamIndex = state.teams.findIndex(team => team.id === teamId);
      if (teamIndex !== -1) {
        state.teams[teamIndex].members = state.teams[teamIndex].members.filter(id => id !== userId);
        state.teams[teamIndex].updatedAt = new Date().toISOString();
      }
    },
  },
});

export const {
  fetchTeamsStart,
  fetchTeamsSuccess,
  fetchTeamsFailure,
  addTeam,
  updateTeam,
  deleteTeam,
  addTeamMember,
  removeTeamMember,
} = teamsSlice.actions;

export default teamsSlice.reducer;