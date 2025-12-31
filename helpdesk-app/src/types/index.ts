// Enums
export enum UserRole {
  ADMIN = 'admin',
  AGENT = 'agent',
  CUSTOMER = 'customer'
}

// Interfaces
export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface Ticket {
  id: number;
  subject: string;
  description: string;
  status_id: number | null;
  priority_id: number | null;
  status_name: string | null;
  priority_name: string | null;
  created_by: number;
  assigned_to: number | null;
  created_at: string;
  updated_at: string | null;
  // Optional fields that might come from specific endpoints
  user_name?: string;
  assigned_to_name?: string;
  comments?: Comment[];
}

export interface Comment {
  id: number;
  ticket_id: number;
  author_id: number;
  content: string;
  author_name: string;
  author_email: string;
  created_at: string;
}

export interface Status {
  id: number;
  name: string;
}

export interface Priority {
  id: number;
  name: string;
}

// Request/Response Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface CreateTicketRequest {
  subject: string;
  description: string;
  status_id?: number;
  priority_id?: number;
  assigned_to?: number;
}

export interface UpdateTicketRequest {
  status_id?: number;
  priority_id?: number;
  assigned_to?: number;
}

export interface CreateCommentRequest {
  content: string;
}

// State
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface TicketsState {
  list: Ticket[];
  currentTicket: Ticket | null;
  statuses: Status[];
  priorities: Priority[];
  users: User[]; // For admin to assign tickets
  loading: boolean;
  error: string | null;
}

export interface AppState {
  auth: AuthState;
  tickets: TicketsState;
}