import React, { useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { logout } from '../features/auth/authSlice';
import { fetchTickets } from '../features/tickets/ticketsSlice';
import { RootState, AppDispatch } from '../app/store'; 
import { 
  Container, Typography, Box, Card, CardActionArea, 
  Button, Avatar, Paper, Stack, Fade, CircularProgress
} from '@mui/material';
import { 
  ConfirmationNumber as TicketIcon, 
  AddCircle as NewTicketIcon, 
  Logout as LogoutIcon,
  Person as PersonIcon,
  SupportAgent as AgentIcon,
  TrendingUp as TrendingIcon,
  Settings as SettingsIcon,
  BarChart as ChartIcon
} from '@mui/icons-material';

interface NavCardProps {
  to: string;
  title: string;
  icon: React.ElementType;
  color: string;
  subtitle: string;
}

const NavCard = ({ to, title, icon: Icon, color, subtitle }: NavCardProps) => (
  <Card elevation={0} sx={{ 
    height: '100%',
    borderRadius: 4, 
    border: '1px solid #eef0f2',
    transition: 'all 0.3s ease', 
    '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 12px 30px rgba(0,0,0,0.08)', borderColor: color } 
  }}>
    <CardActionArea component={Link} to={to} sx={{ p: 3, height: '100%' }}>
      <Avatar sx={{ bgcolor: `${color}15`, color: color, mb: 2, width: 48, height: 48 }}>
        <Icon />
      </Avatar>
      <Typography variant="h6" fontWeight="800" gutterBottom>{title}</Typography>
      <Typography variant="body2" color="text.secondary">{subtitle}</Typography>
    </CardActionArea>
  </Card>
);

export default function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { list: tickets, loading } = useSelector((state: RootState) => state.tickets);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      dispatch(fetchTickets());
    }
  }, [isAuthenticated, navigate, dispatch]);

  const stats = useMemo(() => {
    const all = Array.isArray(tickets) ? tickets : [];
    return {
      total: all.length,
      open: all.filter(t => t.status_name?.includes('פתוח') || t.status_name?.includes('Open')).length,
      closed: all.filter(t => t.status_name?.includes('סגור') || t.status_name?.includes('Closed')).length,
    };
  }, [tickets]);

  if (!user) return null;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Fade in timeout={800}>
        <Box>
          <Paper elevation={0} sx={{ p: 4, borderRadius: 5, background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: 'white', mb: 4 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="center" justifyContent="space-between">
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ width: 70, height: 70, bgcolor: 'primary.main' }}>{user.name?.[0] || 'U'}</Avatar>
                <Box>
                  <Typography variant="h4" fontWeight="900">שלום, {user.name} 👋</Typography>
                  <Typography variant="body1" sx={{ opacity: 0.7 }}>תפקיד: {user.role === 'admin' ? 'מנהל' : user.role === 'agent' ? 'סוכן' : 'לקוח'}</Typography>
                </Box>
              </Stack>
              <Button variant="outlined" onClick={() => { dispatch(logout()); navigate('/login'); }} startIcon={<LogoutIcon />} sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>יציאה</Button>
            </Stack>
          </Paper>

          {/* סטטיסטיקות - שימוש ב-Flexbox במקום Grid כדי למנוע שגיאות טיפוסים */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 5 }}>
            {[
              { label: 'סה"כ פניות', val: stats.total, col: '#6366f1', icon: <TicketIcon /> },
              { label: 'ממתין לטיפול', val: stats.open, col: '#f43f5e', icon: <TrendingIcon /> },
              { label: 'פניות שנסגרו', val: stats.closed, col: '#10b981', icon: <ChartIcon /> }
            ].map((s, i) => (
              <Paper key={i} sx={{ p: 3, borderRadius: 4, flex: { xs: '1 1 100%', sm: '1 1 30%' }, display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #f1f5f9' }}>
                <Box>
                  <Typography variant="h4" fontWeight="900" sx={{ color: s.col }}>{loading ? <CircularProgress size={20} /> : s.val}</Typography>
                  <Typography variant="body2" color="text.secondary" fontWeight="600">{s.label}</Typography>
                </Box>
                <Avatar sx={{ bgcolor: `${s.col}15`, color: s.col }}>{s.icon}</Avatar>
              </Paper>
            ))}
          </Box>

          <Typography variant="h5" fontWeight="800" sx={{ mb: 3 }}>פעולות מהירות</Typography>
          
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
            {user.role === 'customer' ? (
              <>
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 30%' } }}><NavCard to="/tickets/new" title="פנייה חדשה" subtitle="פתיחת קריאה חדשה" icon={NewTicketIcon} color="#f43f5e" /></Box>
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 30%' } }}><NavCard to="/tickets" title="הפניות שלי" subtitle="מעקב אחרי פניות" icon={TicketIcon} color="#6366f1" /></Box>
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 30%' } }}><NavCard to="/profile" title="פרופיל" subtitle="ניהול חשבון" icon={PersonIcon} color="#8b5cf6" /></Box>
              </>
            ) : (
              <>
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 30%' } }}><NavCard to="/tickets" title="מרכז פניות" subtitle="ניהול פניות לקוחות" icon={AgentIcon} color="#6366f1" /></Box>
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 30%' } }}><NavCard to="/reports" title="דו''חות" subtitle="ביצועים ואנליטיקה" icon={ChartIcon} color="#10b981" /></Box>
                {user.role === 'admin' && (
                  <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 30%' } }}><NavCard to="/admin/settings" title="ניהול" subtitle="הגדרות מערכת" icon={SettingsIcon} color="#f59e0b" /></Box>
                )}
              </>
            )}
          </Box>
        </Box>
      </Fade>
    </Container>
  );
}