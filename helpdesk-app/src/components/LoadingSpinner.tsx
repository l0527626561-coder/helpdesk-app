import { Box, CircularProgress, Typography, Stack, Fade } from '@mui/material';

interface LoadingSpinnerProps {
  message?: string;
  fullPage?: boolean; // הוספתי אופציה למרכז את זה על כל המסך אם רוצים
}

export default function LoadingSpinner({ 
  message = "טוען נתונים, נא להמתין...", 
  fullPage = false 
}: LoadingSpinnerProps) {
  return (
    <Fade in timeout={600}>
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: fullPage ? '80vh' : '300px', 
          width: '100%',
          py: 5 
        }}
      >
        <Stack spacing={3} alignItems="center">
          <Box sx={{ position: 'relative', display: 'inline-flex' }}>
            {/* ספינר רקע עמום למראה מודרני */}
            <CircularProgress
              variant="determinate"
              sx={{ color: 'rgba(0,0,0,0.05)' }}
              size={60}
              thickness={4}
              value={100}
            />
            {/* הספינר הפעיל */}
            <CircularProgress 
              variant="indeterminate"
              disableShrink
              size={60} 
              thickness={4} 
              sx={{ 
                color: 'primary.main',
                animationDuration: '700ms',
                position: 'absolute',
                left: 0,
                [`& .MuiCircularProgress-circle`]: {
                  strokeLinecap: 'round',
                },
              }} 
            />
          </Box>
          
          <Typography 
            variant="h6" 
            sx={{ 
              color: 'text.secondary',
              fontWeight: 600,
              opacity: 0.8,
              textAlign: 'center'
            }}
          >
            {message}
          </Typography>
        </Stack>
      </Box>
    </Fade>
  );
}