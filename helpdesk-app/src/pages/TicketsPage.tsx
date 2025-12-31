import { useEffect, useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTickets, fetchStatuses, fetchPriorities } from '../features/tickets/ticketsSlice';
import { RootState, AppDispatch } from '../app/store';
import { 
  Container, Typography, Box, Paper, Button, 
  Stack, TextField, InputAdornment, MenuItem, Select, SelectChangeEvent,
  FormControl, InputLabel, Chip, Divider, Fade
} from '@mui/material';
import { 
  Add as AddIcon, 
  Refresh as RefreshIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Sort as SortIcon
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import TicketsList from '../components/TicketsList';
import LoadingSpinner from '../components/LoadingSpinner';
import { UserRole } from '../types';

export default function TicketsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { list, loading, statuses, priorities } = useSelector((state: RootState) => state.tickets);

  // Local state for filters and sorting
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<number | 'all'>('all');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    dispatch(fetchTickets());
    dispatch(fetchStatuses());
    dispatch(fetchPriorities());
  }, [dispatch]);

  // לוגיקת סינון ומיון - useMemo כדי לא לחשב מחדש בכל רינדור
  const filteredTickets = useMemo(() => {
    let result = [...list];

    // 1. סינון לפי חיפוש
    if (searchTerm) {
      result = result.filter(t => 
        t.subject?.toLowerCase().includes(searchTerm.toLowerCase()) || 
        t.id.toString().includes(searchTerm)
      );
    }

    // 2. Filter by status
    if (statusFilter !== 'all') {
      result = result.filter(t => t.status_id === statusFilter);
    }

    // 3. Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case 'oldest':
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        case 'priority':
          // Assuming higher priority_id means higher priority
          return (b.priority_id || 0) - (a.priority_id || 0);
        default:
          return 0;
      }
    });

    return result;
  }, [list, searchTerm, statusFilter, sortBy]);

  if (loading && list.length === 0) return <LoadingSpinner fullPage />;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* כותרת ופעולות ראשיות */}
      <Box sx={{ mb: 4 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2}>
          <Box>
            <Typography variant="h4" fontWeight="900" color="primary.dark">
              {user?.role === UserRole.CUSTOMER ? 'הפניות שלי' : 'מרכז ניהול פניות'}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
              {filteredTickets.length} פניות נמצאו במערכת
            </Typography>
          </Box>
          
          <Stack direction="row" spacing={2}>
            <Button 
              variant="outlined" 
              startIcon={<RefreshIcon />} 
              onClick={() => dispatch(fetchTickets())}
              sx={{ borderRadius: 3, textTransform: 'none', fontWeight: 700 }}
            >
              רענון
            </Button>
            {user?.role === UserRole.CUSTOMER && (
              <Button 
                variant="contained" 
                startIcon={<AddIcon />} 
                component={Link} 
                to="/tickets/new"
                sx={{ borderRadius: 3, px: 4, fontWeight: 900, boxShadow: '0 8px 20px rgba(63, 81, 181, 0.2)' }}
              >
                פנייה חדשה
              </Button>
            )}
          </Stack>
        </Stack>
      </Box>

      {/* שורת סינון וחיפוש מודרנית */}
      <Paper elevation={0} sx={{ p: 2, borderRadius: 4, mb: 3, border: '1px solid #f1f5f9', bgcolor: 'white' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center">
          <TextField
            placeholder="חיפוש לפי נושא או מספר פנייה..."
            fullWidth
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment>,
              sx: { borderRadius: 3, bgcolor: '#f8fafc' }
            }}
          />

          <Stack direction="row" spacing={1} sx={{ width: { xs: '100%', md: 'auto' } }}>
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel>סינון לפי סטטוס</InputLabel>
              <Select
                value={statusFilter === 'all' ? 'all' : String(statusFilter)}
                label="סינון לפי סטטוס"
                onChange={(e: SelectChangeEvent<string | number>) => setStatusFilter(e.target.value as number | 'all')}
                sx={{ borderRadius: 3, bgcolor: '#f8fafc' }}
                IconComponent={FilterIcon}
              >
                <MenuItem value="all">הכל</MenuItem>
                {statuses.map(status => (
                  <MenuItem key={status.id} value={status.id}>{status.name}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel>מיון לפי</InputLabel>
              <Select
                value={sortBy}
                label="מיון לפי"
                onChange={(e) => setSortBy(e.target.value)}
                sx={{ borderRadius: 3, bgcolor: '#f8fafc' }}
                IconComponent={SortIcon}
              >
                <MenuItem value="newest">הכי חדש</MenuItem>
                <MenuItem value="oldest">הכי ישן</MenuItem>
                <MenuItem value="priority">דחיפות גבוהה</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </Stack>
      </Paper>

      {/* רשימת הפניות */}
      <Fade in timeout={800}>
        <Box>
          <TicketsList tickets={filteredTickets} />
        </Box>
      </Fade>
    </Container>
  );
}