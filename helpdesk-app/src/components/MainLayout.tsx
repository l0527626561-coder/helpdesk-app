import { Box, Container, CssBaseline, Fade, Typography } from '@mui/material';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';

export default function MainLayout() {
  const location = useLocation();

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh', 
      // רקע משופר עם טקסטורה עדינה של SaaS מודרני
      bgcolor: '#f8fafc',
      backgroundImage: `
        radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.03) 0, transparent 50%), 
        radial-gradient(at 100% 0%, rgba(168, 85, 247, 0.03) 0, transparent 50%),
        radial-gradient(at 50% 100%, rgba(59, 130, 246, 0.02) 0, transparent 50%)
      `,
    }}>
      <CssBaseline />
      
      {/* ה-Navbar שאנחנו הולכים לשדרג בשלב הבא */}
      <Navbar />

      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          // pt מותאם כדי שהתוכן לא ייכנס תחת ה-Navbar הקבוע (Fixed)
          pt: { xs: 10, md: 12 }, 
          pb: 8, 
          px: { xs: 2, sm: 3 },
          position: 'relative',
          zIndex: 1
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 0, sm: 2 } }}>
          {/* מעבר רך בין דפים */}
          <Fade key={location.pathname} in={true} timeout={400}>
            <Box>
              <Outlet />
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* פוטר (Footer) נקי */}
      <Box 
        component="footer" 
        sx={{ 
          py: 4, 
          px: 2, 
          mt: 'auto', 
          textAlign: 'center',
          backgroundColor: 'rgba(255, 255, 255, 0.6)',
          backdropFilter: 'blur(10px)',
          borderTop: '1px solid rgba(0,0,0,0.05)',
        }}
      >
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, opacity: 0.8 }}>
          © {new Date().getFullYear()} HelpDesk System • פותח עבור ניהול מערך תמיכה
        </Typography>
      </Box>
    </Box>
  );
}