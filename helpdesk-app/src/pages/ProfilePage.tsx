import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../app/store';
import { 
  Container, Paper, Typography, Box, Avatar, 
  Stack, Divider, Card, CardContent, Fade, Grow, Zoom, Chip 
} from '@mui/material';
import { 
  Email as EmailIcon, 
  Badge as BadgeIcon, 
  AdminPanelSettings as AdminIcon,
  HelpOutline as HelpIcon,
  VerifiedUser as VerifiedIcon
} from '@mui/icons-material';

export default function ProfilePage() {
  const { user } = useSelector((state: RootState) => state.auth);

  if (!user) return null;

  // צבעים מותאמים לפי תפקיד
  const isAdmin = user.role === 'admin' || user.role === 'agent';
  const themeColor = isAdmin ? '#6366f1' : '#10b981';

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Zoom in timeout={600}>
        <Paper 
          elevation={0} 
          sx={{ 
            borderRadius: 8, 
            overflow: 'hidden', 
            border: '1px solid #f1f5f9',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.08)'
          }}
        >
          {/* רקע עליון עם גרדיאנט מודרני */}
          <Box sx={{ 
            height: 140, 
            background: `linear-gradient(135deg, ${themeColor} 0%, #1e293b 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            px: 3
          }}>
             {isAdmin && <Chip label="Staff Account" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 800, backdropFilter: 'blur(4px)' }} />}
          </Box>
          
          <Box sx={{ px: { xs: 3, md: 5 }, pb: 5, position: 'relative' }}>
            {/* אווטאר מעוצב */}
            <Avatar 
              sx={{ 
                width: 120, 
                height: 120, 
                bgcolor: 'white', 
                color: themeColor,
                fontSize: '3.5rem',
                fontWeight: 900,
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                position: 'absolute',
                top: -60,
                right: 32, // מותאם ל-RTL
                border: '6px solid white'
              }}
            >
              {user.name[0].toUpperCase()}
            </Avatar>

            <Box sx={{ mt: 9, mb: 4 }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography variant="h3" fontWeight="900" color="#1e293b">
                  {user.name}
                </Typography>
                <VerifiedIcon sx={{ color: themeColor, fontSize: 28 }} />
              </Stack>
              <Typography variant="h6" color="text.secondary" sx={{ opacity: 0.8, fontWeight: 500 }}>
                {isAdmin ? 'מנהל מערכת ותמיכה' : 'לקוח רשום במערכת'}
              </Typography>
            </Box>

            <Divider sx={{ mb: 4, borderColor: '#f1f5f9' }} />

            <Stack spacing={3}>
              <ProfileInfoRow 
                icon={<EmailIcon />} 
                label="כתובת אימייל" 
                value={user.email} 
                delay={1000} 
              />
              <ProfileInfoRow 
                icon={<BadgeIcon />} 
                label="מזהה משתמש" 
                value={`#${user.id}`} 
                delay={1200} 
              />
              <ProfileInfoRow 
                icon={<AdminIcon />} 
                label="סוג חשבון" 
                value={user.role.toUpperCase()} 
                delay={1400} 
              />
            </Stack>
          </Box>

          <Box sx={{ bgcolor: '#f8fafc', py: 2.5, textAlign: 'center', borderTop: '1px solid #f1f5f9' }}>
            <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600, letterSpacing: 0.5 }}>
              ID: {crypto.randomUUID?.().slice(0, 8) || 'SESSION-ACTIVE'}
            </Typography>
          </Box>
        </Paper>
      </Zoom>

      <Grow in timeout={1600}>
        <Card sx={{ 
          mt: 3, 
          borderRadius: 5, 
          bgcolor: '#f0f9ff', 
          border: '1px solid #e0f2fe',
          boxShadow: 'none'
        }}>
          <CardContent sx={{ py: '16px !important' }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ bgcolor: '#0ea5e9', p: 1, borderRadius: 2, display: 'flex' }}>
                <HelpIcon sx={{ color: 'white' }} />
              </Box>
              <Typography variant="body2" fontWeight="700" color="#0369a1">
                צריך עזרה בהגדרות החשבון? פנה למנהל המערכת
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </Grow>
    </Container>
  );
}

// קומפוננטת עזר לשורות המידע
function ProfileInfoRow({ icon, label, value, delay }: { icon: React.ReactNode, label: string, value: string, delay: number }) {
  return (
    <Fade in timeout={delay}>
      <Stack direction="row" spacing={2.5} alignItems="center">
        <Avatar sx={{ 
          bgcolor: '#f1f5f9', 
          color: '#475569',
          width: 48,
          height: 48
        }}>
          {icon}
        </Avatar>
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: 'uppercase', mb: 0.5, display: 'block' }}>
            {label}
          </Typography>
          <Typography variant="body1" fontWeight="800" color="#334155">
            {value}
          </Typography>
        </Box>
      </Stack>
    </Fade>
  );
}