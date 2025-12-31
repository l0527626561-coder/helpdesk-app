import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { loginUser, clearError } from '../features/auth/authSlice';
import { RootState, AppDispatch } from '../app/store';
import { LoginRequest } from '../types';
import { 
  Container, Box, Paper, TextField, Button, 
  Typography, Avatar, Alert, CircularProgress,
  InputAdornment, IconButton, Fade
} from '@mui/material';
import { 
  LockOutlined as LockIcon, 
  EmailOutlined as EmailIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon 
} from '@mui/icons-material';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector((state: RootState) => state.auth);

  const { control, handleSubmit, formState: { errors } } = useForm<LoginRequest>({
    defaultValues: { email: '', password: '' },
    mode: 'onBlur'
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard'); // Redirect to dashboard on successful login
    }
    return () => { dispatch(clearError()); };
  }, [isAuthenticated, navigate, dispatch]);

  const onSubmit = (data: LoginRequest) => {
    dispatch(loginUser(data));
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
        <Fade in={true} timeout={1000}>
          <Paper elevation={12} sx={{ 
            p: 4, 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            borderRadius: 5,
            boxShadow: '0px 20px 40px rgba(0,0,0,0.1)' 
          }}>
            
            <Avatar sx={{ m: 1, bgcolor: 'primary.main', width: 60, height: 60, mb: 2 }}>
              <LockIcon fontSize="large" />
            </Avatar>
            
            <Typography component="h1" variant="h4" fontWeight="800" color="primary.dark">
              ברוכים השבים
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
              התחבר כדי לנהל את הפניות שלך
            </Typography>

            {error && (
              <Alert severity="error" variant="filled" sx={{ width: '100%', mb: 3, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
              <Controller
                name="email"
                control={control}
                rules={{ 
                  required: 'שדה אימייל הוא חובה',
                  pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'כתובת אימייל לא תקינה' }
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="אימייל"
                    autoComplete="email"
                    autoFocus
                    margin="normal"
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    InputProps={{
                      startAdornment: <InputAdornment position="start"><EmailIcon color="action" /></InputAdornment>,
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                  />
                )}
              />
              
              <Controller
                name="password"
                control={control}
                rules={{ required: 'שדה סיסמה הוא חובה' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="סיסמה"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    margin="normal"
                    error={!!errors.password}
                    helperText={errors.password?.message}
                    InputProps={{
                      startAdornment: <InputAdornment position="start"><LockIcon color="action" /></InputAdornment>,
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                            {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 }, mb: 4 }}
                  />
                )}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{ 
                  py: 1.8, 
                  borderRadius: 3, 
                  fontWeight: 'bold', 
                  fontSize: '1.1rem',
                  textTransform: 'none',
                  boxShadow: '0 8px 16px rgba(25, 118, 210, 0.3)',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 20px rgba(25, 118, 210, 0.4)',
                  }
                }}
              >
                {loading ? <CircularProgress size={26} color="inherit" /> : 'כניסה למערכת'}
              </Button>
            </Box>
          </Paper>
        </Fade>
        
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4, fontWeight: 500 }}>
          TicketMaster System © {new Date().getFullYear()}
        </Typography>
      </Container>
    </Box>
  );
}