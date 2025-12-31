import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser } from "../features/auth/authSlice";import { RootState, AppDispatch } from '../app/store';
import { 
  Container, Box, Paper, TextField, Button, 
  Typography, Avatar, Alert, CircularProgress, 
  InputAdornment, IconButton, Fade
} from '@mui/material';
import { 
  LockOutlined as LockIcon, 
  Email as EmailIcon, 
  Visibility, 
  VisibilityOff 
} from '@mui/icons-material';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      py: 4
    }}>
      <Container maxWidth="xs">
        <Fade in timeout={1000}>
          <Paper elevation={20} sx={{ 
            p: 5, 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            borderRadius: 6,
            backdropFilter: 'blur(10px)',
            backgroundColor: 'rgba(255, 255, 255, 0.9)'
          }}>
            <Avatar sx={{ m: 1, bgcolor: 'primary.main', width: 64, height: 64, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
              <LockIcon fontSize="large" />
            </Avatar>
            
            <Typography variant="h4" fontWeight="900" sx={{ mt: 2, mb: 1, color: '#1a202c' }}>
              ברוכים הבאים
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
              אנא הכנס פרטים כדי להתחבר למערכת
            </Typography>

            {error && (
              <Alert severity="error" variant="filled" sx={{ width: '100%', mb: 3, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
              <TextField
                fullWidth
                label="כתובת אימייל"
                autoComplete="email"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                margin="normal"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon color="action" />
                    </InputAdornment>
                  ),
                  sx: { borderRadius: 3 }
                }}
              />
              <TextField
                fullWidth
                label="סיסמה"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                margin="normal"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                  sx: { borderRadius: 3 }
                }}
              />
              
              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{ 
                  mt: 4, 
                  py: 1.8, 
                  borderRadius: 3, 
                  fontWeight: 'bold', 
                  fontSize: '1.1rem',
                  textTransform: 'none',
                  boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                  transition: 'all 0.2s',
                  '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 12px 20px rgba(0,0,0,0.15)' }
                }}
              >
                {loading ? <CircularProgress size={26} color="inherit" /> : 'כניסה למערכת'}
              </Button>
            </Box>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
}