import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import TicketsPage from './pages/TicketsPage';
import TicketDetailsPage from './pages/TicketDetailsPage';
import NewTicketPage from './pages/NewTicketPage';
import ProfilePage from './pages/ProfilePage';
import AdminSettings from './pages/AdminSettings'; 
import NotFound from './pages/NotFound';
import MainLayout from './components/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. נתיב ציבורי */}
        <Route path="/login" element={<LoginPage />} />

        {/* 2. שכבת הגנה כללית */}
        <Route element={<ProtectedRoute />}>
          
          <Route element={<MainLayout />}>
            
            {/* נתיבים משותפים - כולם יכולים לראות את אלו */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tickets" element={<TicketsPage />} />
            <Route path="/tickets/:id" element={<TicketDetailsPage />} />
            <Route path="/profile" element={<ProfilePage />} />

            {/* נתיבים המוגבלים ללקוח בלבד - Agent לא צריך לפתוח פניות לפי ה-Swagger */}
            <Route element={<ProtectedRoute allowedRoles={['customer']} />}>
              <Route path="/tickets/new" element={<NewTicketPage />} />
            </Route>

            {/* נתיבים המוגבלים למנהל ולסוכן - שניהם מנהלים את המערכת */}
            <Route element={<ProtectedRoute allowedRoles={['admin', 'agent']} />}>
              <Route path="/admin/settings" element={<AdminSettings />} />
              {/* אם יש דפי דוחות או ניהול נוספים, להוסיף כאן */}
            </Route>
            
          </Route>
        </Route>

        {/* 4. ניתובים אוטומטיים */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;