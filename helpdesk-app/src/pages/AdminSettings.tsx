import React, { useState } from 'react';
import { 
  Container, Typography, Paper, Box, Stack, Switch, 
  FormControlLabel, Divider, Button, Fade, CircularProgress, Snackbar, Alert 
} from '@mui/material';
import { 
  Settings as SettingsIcon, 
  Save as SaveIcon, 
  Security as SecurityIcon, 
  Notifications as NotificationIcon,
  Translate as LanguageIcon
} from '@mui/icons-material';

export default function AdminSettings() {
  const [loading, setLoading] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleSave = () => {
    setLoading(true);
    // סימולציה של שמירה לשרת
    setTimeout(() => {
      setLoading(false);
      setSnackbarOpen(true);
    }, 1500);
  };

  return (
    <Fade in timeout={800}>
      <Container maxWidth="md" sx={{ py: 6 }}>
        {/* Header מעוצב */}
        <Box sx={{ mb: 5, textAlign: { xs: 'center', md: 'right' } }}>
          <Stack direction="row" spacing={2} alignItems="center" justifyContent={{ xs: 'center', md: 'flex-start' }} sx={{ mb: 1 }}>
            <Box sx={{ bgcolor: 'primary.main', color: 'white', p: 1, borderRadius: 2, display: 'flex' }}>
              <SettingsIcon fontSize="medium" />
            </Box>
            <Typography variant="h4" fontWeight="900" sx={{ color: '#1e293b' }}>
              הגדרות ניהול מערכת
            </Typography>
          </Stack>
          <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>
            שליטה מלאה על אבטחה, התראות ופרמטרים גלובליים של ה-HelpDesk
          </Typography>
        </Box>

        <Paper 
          elevation={0} 
          sx={{ 
            p: { xs: 3, md: 5 }, 
            borderRadius: 6, 
            border: '1px solid #f1f5f9',
            boxShadow: '0 20px 50px rgba(0,0,0,0.04)',
            bgcolor: 'white'
          }}
        >
          <Stack spacing={5}>
            
            {/* סעיף אבטחה */}
            <Box>
              <SettingHeader icon={<SecurityIcon color="primary" />} title="אבטחה והרשאות" />
              <Box sx={{ bgcolor: '#f8fafc', p: 3, borderRadius: 4, border: '1px solid #f1f5f9' }}>
                <Stack spacing={1}>
                  <StyledSwitch label="אימות דו-שלבי למנהלים (2FA)" defaultChecked />
                  <StyledSwitch label="חסימת הרשמת משתמשים חדשים באופן עצמאי" />
                  <StyledSwitch label="ניתוק אוטומטי לאחר 30 דקות של חוסר פעילות" defaultChecked />
                </Stack>
              </Box>
            </Box>

            {/* סעיף התראות */}
            <Box>
              <SettingHeader icon={<NotificationIcon color="secondary" />} title="התראות מערכת" />
              <Box sx={{ bgcolor: '#fdf2f8', p: 3, borderRadius: 4, border: '1px solid #fce7f3' }}>
                <Stack spacing={1}>
                  <StyledSwitch label="שלח התראת Push למנהל על כל פנייה דחופה" defaultChecked />
                  <StyledSwitch label="עדכן לקוח אוטומטית במייל בעת שינוי סטטוס" defaultChecked />
                  <StyledSwitch label="דו''ח יומי לסיכום פניות פתוחות" />
                </Stack>
              </Box>
            </Box>

            {/* סעיף שפה וממשק */}
            <Box>
              <SettingHeader icon={<LanguageIcon sx={{ color: '#0ea5e9' }} />} title="ממשק ושפה" />
              <Box sx={{ bgcolor: '#f0f9ff', p: 3, borderRadius: 4, border: '1px solid #e0f2fe' }}>
                <Stack spacing={1}>
                  <StyledSwitch label="ממשק בשפה העברית (RTL)" defaultChecked />
                  <StyledSwitch label="מצב כהה (Dark Mode) גלובלי" />
                </Stack>
              </Box>
            </Box>

            {/* כפתור שמירה */}
            <Box sx={{ pt: 2, display: 'flex', justifyContent: 'flex-end' }}>
              <Button 
                variant="contained" 
                size="large" 
                onClick={handleSave}
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
                sx={{ 
                  borderRadius: 4, 
                  px: 6, 
                  py: 1.5,
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  boxShadow: '0 10px 25px rgba(25, 118, 210, 0.25)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 15px 30px rgba(25, 118, 210, 0.35)',
                  }
                }}
              >
                {loading ? 'שומר שינויים...' : 'שמירת הגדרות'}
              </Button>
            </Box>
          </Stack>
        </Paper>
      </Container>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2500}
        onClose={(_, reason) => {
          if (reason === 'clickaway') return;
          setSnackbarOpen(false);
        }}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          severity="success"
          variant="filled"
          sx={{ borderRadius: 3, fontWeight: 700 }}
          onClose={() => setSnackbarOpen(false)}
        >
          ההגדרות נשמרו בהצלחה!
        </Alert>
      </Snackbar>
    </Fade>
  );
}

// קומפוננטת עזר לכותרות סעיפים
function SettingHeader({ icon, title }: { icon: React.ReactNode, title: string }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2.5 }}>
      {icon}
      <Typography variant="h6" fontWeight="800" sx={{ color: '#334155' }}>
        {title}
      </Typography>
    </Stack>
  );
}

// קומפוננטת עזר לסוויץ' מעוצב
function StyledSwitch({ label, defaultChecked }: { label: string, defaultChecked?: boolean }) {
  return (
    <FormControlLabel 
      control={<Switch defaultChecked={defaultChecked} color="primary" />} 
      label={<Typography variant="body2" sx={{ fontWeight: 600, color: '#475569' }}>{label}</Typography>} 
      sx={{ 
        width: '100%', 
        justifyContent: 'space-between', 
        flexDirection: 'row-reverse',
        m: 0,
        py: 0.5
      }} 
    />
  );
}