import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../app/store';
import { Ticket, TicketsState, CreateTicketRequest, UpdateTicketRequest, Status, Priority, Comment, CreateCommentRequest, User } from '../../types';
import { logout } from '../auth/authSlice';
import { API_BASE_URL } from '../../config/api';

// Helper for authenticated requests
const createAuthenticatedRequest = async <T,>(url: string, method: string, token: string, body?: T) => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  };
  const config: RequestInit = { method, headers };
  if (body) {
    config.body = JSON.stringify(body);
  }
  const response = await fetch(url, config);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'API request failed');
  }
  return data;
};

// Async Thunks
export const fetchTickets = createAsyncThunk<Ticket[], void, { state: RootState }>(
  'tickets/fetchTickets',
  async (_, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    if (!token) return rejectWithValue('Authentication token not found.');
    try {
      return await createAuthenticatedRequest(`${API_BASE_URL}/tickets`, 'GET', token);
    } catch (error) {
      if (error instanceof Error) return rejectWithValue(error.message);
      return rejectWithValue('An unknown error occurred while fetching tickets.');
    }
  }
);

export const fetchTicketById = createAsyncThunk<Ticket, number, { state: RootState }>(
  'tickets/fetchTicketById',
  async (id, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    if (!token) return rejectWithValue('Authentication token not found.');
    try {
      return await createAuthenticatedRequest(`${API_BASE_URL}/tickets/${id}`, 'GET', token);
    } catch (error) {
      if (error instanceof Error) return rejectWithValue(error.message);
      return rejectWithValue('An unknown error occurred while fetching ticket by id.');
    }
  }
);

export const createTicket = createAsyncThunk<Ticket, CreateTicketRequest, { state: RootState }>(
  'tickets/createTicket',
  async (ticketData, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    if (!token) return rejectWithValue('Authentication token not found.');
    try {
      return await createAuthenticatedRequest(`${API_BASE_URL}/tickets`, 'POST', token, ticketData);
    } catch (error) {
      if (error instanceof Error) return rejectWithValue(error.message);
      return rejectWithValue('An unknown error occurred while creating ticket.');
    }
  }
);

export const updateTicket = createAsyncThunk<Ticket, { id: number; data: UpdateTicketRequest }, { state: RootState }>(
  'tickets/updateTicket',
  async ({ id, data }, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    if (!token) return rejectWithValue('Authentication token not found.');
    try {
      return await createAuthenticatedRequest(`${API_BASE_URL}/tickets/${id}`, 'PATCH', token, data);
    } catch (error) {
      if (error instanceof Error) return rejectWithValue(error.message);
      return rejectWithValue('An unknown error occurred while updating ticket.');
    }
  }
);

export const fetchStatuses = createAsyncThunk<Status[], void, { state: RootState }>(
  'tickets/fetchStatuses',
  async (_, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    if (!token) return rejectWithValue('Authentication token not found.');
    try {
      return await createAuthenticatedRequest(`${API_BASE_URL}/statuses`, 'GET', token);
    } catch (error) {
      if (error instanceof Error) return rejectWithValue(error.message);
      return rejectWithValue('An unknown error occurred while fetching statuses.');
    }
  }
);

export const fetchPriorities = createAsyncThunk<Priority[], void, { state: RootState }>(
  'tickets/fetchPriorities',
  async (_, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    if (!token) return rejectWithValue('Authentication token not found.');
    try {
      return await createAuthenticatedRequest(`${API_BASE_URL}/priorities`, 'GET', token);
    } catch (error) {
      if (error instanceof Error) return rejectWithValue(error.message);
      return rejectWithValue('An unknown error occurred while fetching priorities.');
    }
  }
);

export const fetchUsers = createAsyncThunk<User[], void, { state: RootState }>(
  'tickets/fetchUsers',
  async (_, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    if (!token) return rejectWithValue('Authentication token not found.');
    try {
      return await createAuthenticatedRequest(`${API_BASE_URL}/users`, 'GET', token);
    } catch (error) {
      if (error instanceof Error) return rejectWithValue(error.message);
      return rejectWithValue('An unknown error occurred while fetching users.');
    }
  }
);

export const addComment = createAsyncThunk<Comment, { ticketId: number; commentData: CreateCommentRequest }, { state: RootState }>(
  'tickets/addComment',
  async ({ ticketId, commentData }, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    if (!token) return rejectWithValue('Authentication token not found.');
    try {
      return await createAuthenticatedRequest(`${API_BASE_URL}/tickets/${ticketId}/comments`, 'POST', token, commentData);
    } catch (error) {
      if (error instanceof Error) return rejectWithValue(error.message);
      return rejectWithValue('An unknown error occurred while adding a comment.');
    }
  }
);

const initialState: TicketsState = {
  list: [],
  currentTicket: null,
  statuses: [],
  priorities: [],
  users: [],
  loading: false,
  error: null,
};

const ticketsSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    clearTicketsError: (state) => {
      state.error = null;
    },
    clearCurrentTicket: (state) => {
        state.currentTicket = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Tickets
      .addCase(fetchTickets.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchTickets.fulfilled, (state, action: PayloadAction<Ticket[]>) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchTickets.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      // Fetch Ticket By ID
      .addCase(fetchTicketById.pending, (state) => { state.loading = true; })
      .addCase(fetchTicketById.fulfilled, (state, action: PayloadAction<Ticket>) => {
        state.loading = false;
        state.currentTicket = action.payload;
      })
      .addCase(fetchTicketById.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      // Create Ticket
      .addCase(createTicket.fulfilled, (state, action: PayloadAction<Ticket>) => {
        state.list.push(action.payload);
      })
      // Update Ticket
      .addCase(updateTicket.fulfilled, (state, action: PayloadAction<Ticket>) => {
        const index = state.list.findIndex((t: Ticket) => t.id === action.payload.id); // Add type annotation
        if (index !== -1) {
          state.list[index] = action.payload;
        }
        if (state.currentTicket && state.currentTicket.id === action.payload.id) {
          state.currentTicket = action.payload;
        }
      })
      // Fetch Statuses
      .addCase(fetchStatuses.fulfilled, (state, action: PayloadAction<Status[]>) => {
          state.statuses = action.payload;
      })
      // Fetch Priorities
      .addCase(fetchPriorities.fulfilled, (state, action: PayloadAction<Priority[]>) => {
          state.priorities = action.payload;
      })
      // Fetch Users
      .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
        state.users = action.payload;
      })
      // Add Comment
      .addCase(addComment.fulfilled, (state, action: PayloadAction<Comment>) => {
          if (state.currentTicket && state.currentTicket.id === action.payload.ticket_id) {
              if (!state.currentTicket.comments) {
                  state.currentTicket.comments = [];
              }
              state.currentTicket.comments.push(action.payload);
          }
      })
      // Logout
      .addCase(logout, (state) => {
        state.list = [];
        state.currentTicket = null;
        state.statuses = [];
        state.priorities = [];
        state.users = [];
        state.error = null;
        state.loading = false;
      });
  },
});

export const { clearTicketsError, clearCurrentTicket } = ticketsSlice.actions;
export default ticketsSlice.reducer;