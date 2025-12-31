import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createTicket, clearTicketsError, fetchPriorities } from '../features/tickets/ticketsSlice';
import { AppDispatch, RootState } from '../app/store';
import { CreateTicketRequest } from '../types';
import { 
  Container, 
  Typography, 
  Box, 
  IconButton,
  Tooltip,
  Fade,
  Stack,
  Snackbar,
  Alert
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import TicketForm from '../components/TicketForm';
import { CreateNewFolderOutlined as CreateIcon } from '@mui/icons-material';

export default function NewTicketPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.tickets);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>(
    { open: false, message: '', severity: 'success' }
  );

  useEffect(() => {
    // Clear any previous errors when the component mounts
    dispatch(clearTicketsError());
    dispatch(fetchPriorities());
  }, [dispatch]);

  const handleCreateTicket = async (data: CreateTicketRequest) => {
    const result = await dispatch(createTicket(data));

    if (createTicket.fulfilled.match(result)) {
      setSnackbar({
        open: true,
        severity: 'success',
        message: 'הפנייה נוצרה בהצלחה! צוות התמיכה שלנו יטפל בה בהקדם האפשרי.',
      });
      window.setTimeout(() => navigate('/tickets'), 2000);
    } else {
      setSnackbar({
        open: true,
        severity: 'error',
        message: (result.payload as string) || 'אירעה שגיאה לא צפויה. אנא נסה שוב.',
      });
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 8 } }}>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
        <Tooltip title="חזרה לרשימה">
          <IconButton 
            onClick={() => navigate('/tickets')} 
            sx={{ 
              bgcolor: 'white', 
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              '&:hover': { bgcolor: '#f1f5f9' }
            }}
          >
            <ArrowForwardIcon />
          </IconButton>
        </Tooltip>
        <Typography variant="body2" fontWeight="700" color="text.secondary">
          ביטול וחזרה
        </Typography>
      </Stack>

      <Fade in={true} timeout={800}>
        <Box>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box sx={{ 
              display: 'inline-flex', 
              p: 2, 
              bgcolor: 'primary.light', 
              borderRadius: '20px', 
              color: 'primary.main',
              mb: 2,
              opacity: 0.8
            }}>
              <CreateIcon sx={{ fontSize: 40 }} />
            </Box>
            <Typography variant="h4" fontWeight="900" sx={{ color: '#1e293b', letterSpacing: '-0.5px' }}>
              פתיחת קריאה חדשה
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: 400, mx: 'auto' }}>
              תאר את הבעיה בצורה מפורטת ככל הניתן כדי שנוכל לסייע לך במהירות.
            </Typography>
          </Box>

          <TicketForm onSubmit={handleCreateTicket} loading={loading} />
        </Box>
      </Fade>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={snackbar.severity === 'success' ? 2000 : 4000}
        onClose={(_, reason) => {
          if (reason === 'clickaway') return;
          setSnackbar((s) => ({ ...s, open: false }));
        }}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          sx={{ borderRadius: 3, fontWeight: 700 }}
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}