import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import ticketsReducer from '../features/tickets/ticketsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tickets: ticketsReducer,
  },
});

// השורות האלו מאפשרות לנו להשתמש ב-useSelector עם טיפוסים מדויקים
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;