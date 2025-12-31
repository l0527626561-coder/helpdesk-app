import { useState } from 'react';
import { 
  AppBar, Toolbar, Typography, Button, Box, Container, 
  Stack, Avatar, Divider, Tooltip, Menu, MenuItem, ListItemIcon, IconButton 
} from '@mui/material';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { RootState, AppDispatch } from '../app/store';
import { 
  Dashboard as DashboardIcon, 
  ConfirmationNumber as TicketIcon, 
  Logout as LogoutIcon,
  AdminPanelSettings as AdminIcon,
  Person as PersonIcon,
  BarChart as ChartIcon
} from '@mui/icons-material';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleCloseMenu();
    dispatch(logout());
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        bgcolor: 'rgba(255, 255, 255, 0.9)', 
        backdropFilter: 'blur(12px)', 
        color: '#1a237e', 
        boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
        borderBottom: '1px solid rgba(0,0,0,0.05)',
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between', minHeight: { xs: 64, sm: 70 } }}>
          
          {/* לוגו */}
          <Stack 
            direction="row" 
            spacing={1.5} 
            alignItems="center" 
            component={Link} 
            to="/dashboard" 
            sx={{ textDecoration: 'none' }}
          >
            <Avatar sx={{ bgcolor: 'primary.main', width: 38, height: 38, borderRadius: 2, boxShadow: '0 4px 10px rgba(63, 81, 181, 0.3)' }}>
              <TicketIcon sx={{ color: '#fff', fontSize: 22 }} />
            </Avatar>
            <Typography 
              variant="h6" 
              fontWeight="900" 
              sx={{ 
                display: { xs: 'none', md: 'block' },
                background: 'linear-gradient(45deg, #1a237e 30%, #3f51b5 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: -0.5
              }}
            >
              HELPDESK
            </Typography>
          </Stack>

          {/* ניווט מרכזי - מותאם תפקיד */}
          <Stack direction="row" spacing={1} sx={{ bgcolor: '#f5f7fb', p: 0.5, borderRadius: 3 }}>
            <Button 
              component={Link} 
              to="/dashboard"
              startIcon={<DashboardIcon />}
              sx={{ 
                borderRadius: 2.5, px: 2,
                color: isActive('/dashboard') ? 'primary.main' : 'text.secondary',
                bgcolor: isActive('/dashboard') ? '#fff' : 'transparent',
                boxShadow: isActive('/dashboard') ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                '&:hover': { bgcolor: isActive('/dashboard') ? '#fff' : 'rgba(0,0,0,0.04)' }
              }}
            >
              <Typography variant="body2" fontWeight={isActive('/dashboard') ? '800' : '500'}>דאשבורד</Typography>
            </Button>
            
            <Button 
              component={Link} 
              to="/tickets"
              startIcon={<TicketIcon />}
              sx={{ 
                borderRadius: 2.5, px: 2,
                color: isActive('/tickets') ? 'primary.main' : 'text.secondary',
                bgcolor: isActive('/tickets') ? '#fff' : 'transparent',
                boxShadow: isActive('/tickets') ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                '&:hover': { bgcolor: isActive('/tickets') ? '#fff' : 'rgba(0,0,0,0.04)' }
              }}
            >
              <Typography variant="body2" fontWeight={isActive('/tickets') ? '800' : '500'}>פניות</Typography>
            </Button>

            {/* הצגת דו"חות רק למנהלים וסוכנים */}
            {(user?.role === 'admin' || user?.role === 'agent') && (
              <Button 
                component={Link} 
                to="/reports"
                startIcon={<ChartIcon />}
                sx={{ 
                  borderRadius: 2.5, px: 2,
                  color: isActive('/reports') ? 'primary.main' : 'text.secondary',
                  bgcolor: isActive('/reports') ? '#fff' : 'transparent',
                  boxShadow: isActive('/reports') ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                  display: { xs: 'none', md: 'flex' },
                  '&:hover': { bgcolor: isActive('/reports') ? '#fff' : 'rgba(0,0,0,0.04)' }
                }}
              >
                <Typography variant="body2" fontWeight={isActive('/reports') ? '800' : '500'}>דו"חות</Typography>
              </Button>
            )}
          </Stack>

          {/* צד שמאל - פרופיל */}
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="body2" fontWeight="700" sx={{ display: { xs: 'none', sm: 'block' }, mr: 1 }}>
              {user?.name}
            </Typography>

            <Tooltip title="הגדרות ופרופיל">
              <IconButton 
                onClick={handleOpenMenu}
                sx={{ 
                  p: 0.5, border: '2px solid', 
                  borderColor: open ? 'primary.main' : 'transparent',
                }}
              >
                <Avatar 
                  sx={{ width: 35, height: 35, bgcolor: 'primary.main', fontSize: '0.9rem', fontWeight: 'bold' }}
                >
                  {user?.name?.charAt(0).toUpperCase()}
                </Avatar>
              </IconButton>
            </Tooltip>

            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleCloseMenu}
              onClick={handleCloseMenu}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }} // תיקון ל-RTL
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }} // תיקון ל-RTL
              PaperProps={{
                elevation: 4,
                sx: { borderRadius: 3, mt: 1.5, minWidth: 180, border: '1px solid #eee' }
              }}
            >
              <MenuItem onClick={() => navigate('/profile')}>
                <ListItemIcon><PersonIcon fontSize="small" /></ListItemIcon>
                הפרופיל שלי
              </MenuItem>

              {user?.role === 'admin' && (
                <MenuItem onClick={() => navigate('/admin/settings')}>
                  <ListItemIcon><AdminIcon fontSize="small" /></ListItemIcon>
                  ניהול מערכת
                </MenuItem>
              )}

              <Divider sx={{ my: 1 }} />
              
              <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                <ListItemIcon><LogoutIcon fontSize="small" color="error" /></ListItemIcon>
                התנתקות
              </MenuItem>
            </Menu>
          </Stack>

        </Toolbar>
      </Container>
    </AppBar>
  );
}