import { Box, Button, Typography, Container, Paper, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { 
  ExploreOffOutlined as LostIcon, 
  Home as HomeIcon,
  ArrowForward as BackIcon
} from '@mui/icons-material';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '90vh',
          textAlign: 'center',
        }}
      >
        {/* אלמנט ויזואלי מרכזי */}
        <Box sx={{ position: 'relative', mb: 4 }}>
          <Typography 
            variant="h1" 
            fontWeight="900" 
            sx={{ 
              fontSize: { xs: '8rem', md: '12rem' }, 
              color: '#f1f5f9', // צבע רקע בהיר מאוד
              lineHeight: 0.8,
              userSelect: 'none'
            }}
          >
            404
          </Typography>
          <Box sx={{ 
            position: 'absolute', 
            top: '50%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)',
            color: 'primary.main'
          }}>
            <LostIcon sx={{ fontSize: 120, filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))' }} />
          </Box>
        </Box>

        <Typography variant="h3" fontWeight="900" gutterBottom color="text.primary">
          אופס! נראה שהלכת לאיבוד
        </Typography>
        
        <Typography variant="body1" color="text.secondary" sx={{ mb: 5, maxWidth: 500, fontSize: '1.1rem' }}>
          הדף שחיפשת לא נמצא במערכת. אולי הכתובת שונתה, או שהקישור פשוט לא נכון.
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button
            variant="contained"
            size="large"
            startIcon={<HomeIcon />}
            onClick={() => navigate('/tickets')}
            sx={{ 
              borderRadius: 4, 
              px: 5, 
              py: 1.8, 
              fontWeight: 900, 
              fontSize: '1rem',
              boxShadow: '0 10px 20px rgba(25, 118, 210, 0.2)'
            }}
          >
            חזרה לדף הבית
          </Button>
          
          <Button
            variant="outlined"
            size="large"
            startIcon={<BackIcon />}
            onClick={() => navigate(-1)} // חזרה דף אחד אחורה בהיסטוריה
            sx={{ 
              borderRadius: 4, 
              px: 5, 
              py: 1.8, 
              fontWeight: 800,
              borderWidth: 2,
              '&:hover': { borderWidth: 2 }
            }}
          >
            חזרה לדף הקודם
          </Button>
        </Stack>
      </Box>
    </Container>
  );
}