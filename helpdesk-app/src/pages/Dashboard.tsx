import { useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { logout } from '../features/auth/authSlice';
import { fetchTickets } from '../features/tickets/ticketsSlice';
import { RootState, AppDispatch } from '../app/store'; 
import { Ticket } from '../types';
import { 
  Container, Typography, Box, Card, CardActionArea, 
  Button, Avatar, Paper, Stack, Fade, CircularProgress
} from '@mui/material';
import { 
  ConfirmationNumber as TicketIcon, 
  Assessment as ReportIcon, 
  AddCircle as NewTicketIcon, 
  Logout as LogoutIcon,
  Person as PersonIcon,
  SupportAgent as AgentIcon,
  TrendingUp as TrendingIcon
} from '@mui/icons-material';

interface NavCardProps {
  to: string;
  title: string;
  icon: React.ElementType;
  color: string;
  subtitle: string;
}

export default function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  
  const { user } = useSelector((state: RootState) => state.auth);
  // שליפת הנתונים מה-slice - וודאי שב-Slice שלך קראת לזה list
  const { list: tickets, loading } = useSelector((state: RootState) => state.tickets);

  useEffect(() => {
    dispatch(fetchTickets());
  }, [dispatch]);

  // חישוב סטטיסטיקות
  const stats = useMemo(() => {
    const safeTickets = Array.isArray(tickets) ? tickets : [];
    return {
      total: safeTickets.length,
      open: safeTickets.filter((t: Ticket) => 
        t.status_name && !['closed', 'resolved', 'סגור'].includes(t.status_name.toLowerCase())
      ).length,
      closed: safeTickets.filter((t: Ticket) => 
        t.status_name && ['closed', 'resolved', 'סגור'].includes(t.status_name.toLowerCase())
      ).length
    };
  }, [tickets]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const NavCard = ({ to, title, icon: Icon, color, subtitle }: NavCardProps) => (
    <Card elevation={0} sx={{ 
      flex: 1, 
      minWidth: { xs: '100%', sm: '250px' },
      borderRadius: 5, 
      border: '1px solid #eee',
      transition: 'all 0.3s ease', 
      '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 12px 30px rgba(0,0,0,0.08)', borderColor: color } 
    }}>
      <CardActionArea component={Link} to={to} sx={{ p: 4 }}>
        <Avatar sx={{ bgcolor: `${color}15`, color: color, mb: 2, width: 56, height: 56 }}>
          <Icon fontSize="large" />
        </Avatar>
        <Typography variant="h6" fontWeight="800" gutterBottom>{title}</Typography>
        <Typography variant="body2" color="text.secondary">{subtitle}</Typography>
      </CardActionArea>
    </Card>
  );

  if (!user) return null;

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Fade in timeout={800}>
        <Box>
          {/* Header Card */}
          <Paper elevation={0} sx={{ 
            p: { xs: 3, md: 5 }, 
            borderRadius: 6, 
            background: 'linear-gradient(135deg, #1a237e 0%, #3949ab 100%)', 
            color: 'white', 
            mb: 5,
            position: 'relative',
            overflow: 'hidden'
          }}>
            <Box sx={{ position: 'absolute', right: -50, top: -50, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
            
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="center" justifyContent="space-between">
              <Stack direction="row" spacing={3} alignItems="center">
                <Avatar sx={{ width: 90, height: 90, bgcolor: 'rgba(255,255,255,0.2)', border: '4px solid rgba(255,255,255,0.1)', boxShadow: 4 }}>
                  {user.role === 'customer' ? <PersonIcon sx={{ fontSize: 50 }} /> : <AgentIcon sx={{ fontSize: 50 }} />}
                </Avatar>
                <Box>
                  <Typography variant="h3" fontWeight="900" sx={{ fontSize: { xs: '1.8rem', md: '2.5rem' } }}>
                    שלום, {user.name} 👋
                  </Typography>
                  <Typography variant="h6" sx={{ opacity: 0.8, fontWeight: 400 }}>
                    מחובר בתור: {user.role === 'admin' ? 'מנהל' : user.role === 'agent' ? 'סוכן תמיכה' : 'לקוח'}
                  </Typography>
                </Box>
              </Stack>
              <Button 
                variant="contained" 
                onClick={handleLogout} 
                startIcon={<LogoutIcon />}
                sx={{ bgcolor: 'rgba(255,255,255,0.15)', '&:hover': { bgcolor: 'rgba(255,255,255,0.25)' }, borderRadius: 3, px: 3 }}
              >
                יציאה
              </Button>
            </Stack>
          </Paper>

          {/* Stats Section */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ mb: 6 }}>
            {loading ? (
               <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', py: 4 }}><CircularProgress /></Box>
            ) : (
              [
                { label: 'סה"כ פניות במערכת', val: stats.total, col: '#3f51b5', icon: <TicketIcon /> },
                { label: 'ממתין לטיפול', val: stats.open, col: '#f44336', icon: <TrendingIcon /> },
                { label: 'פניות שנסגרו', val: stats.closed, col: '#4caf50', icon: <AgentIcon /> }
              ].map((s, i) => (
                <Paper key={i} elevation={0} sx={{ 
                  flex: 1, p: 3, borderRadius: 4, border: '1px solid #eee', 
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  transition: '0.3s', '&:hover': { borderColor: s.col, bgcolor: '#fcfcfc' }
                }}>
                  <Box>
                    <Typography variant="h3" fontWeight="900" sx={{ color: s.col }}>{s.val}</Typography>
                    <Typography variant="body2" fontWeight="bold" color="text.secondary">{s.label}</Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: `${s.col}10`, color: s.col }}>{s.icon}</Avatar>
                </Paper>
              ))
            )}
          </Stack>

          <Typography variant="h5" fontWeight="800" sx={{ mb: 3, px: 1 }}>פעולות מהירות</Typography>
          
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
            {/* הפרדה לפי תפקידים */}
            {user.role === 'admin' || user.role === 'agent' ? (
              <>
                <NavCard to="/tickets" title="מרכז הפניות" subtitle="ניהול, מענה ועדכון סטטוס פניות" icon={TicketIcon} color="#3f51b5" />
                <NavCard to="/reports" title="דו''חות אנליטיים" subtitle="ניתוח נתונים וביצועים" icon={ReportIcon} color="#4caf50" />
                {user.role === 'admin' && (
                  <NavCard to="/admin/settings" title="הגדרות מערכת" subtitle="ניהול משתמשים והרשאות" icon={AgentIcon} color="#9c27b0" />
                )}
              </>
            ) : (
              <>
                <NavCard to="/tickets/new" title="פנייה חדשה" subtitle="שלח לנו הודעה ונשמח לעזור" icon={NewTicketIcon} color="#f44336" />
                <NavCard to="/tickets" title="הפניות שלי" subtitle="צפייה בסטטוס הקריאות שלך" icon={TicketIcon} color="#3f51b5" />
                <NavCard to="/profile" title="פרופיל אישי" subtitle="עדכון פרטים והגדרות" icon={PersonIcon} color="#03a9f4" />
              </>
            )}
          </Stack>
        </Box>
      </Fade>
    </Container>
  );
}














