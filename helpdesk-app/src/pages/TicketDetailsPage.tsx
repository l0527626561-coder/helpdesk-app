import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../app/store';
import { fetchTicketById, clearCurrentTicket, addComment, updateTicket, fetchUsers } from '../features/tickets/ticketsSlice';
import { useForm, Controller } from 'react-hook-form';
import { CreateCommentRequest, UpdateTicketRequest, UserRole, Ticket, User, Status } from '../types/index';
import {
  Container, Paper, Typography, Box, Chip, Divider,
  Button, Stack, Alert, Card, CardContent, Fade, TextField,
  FormControl, InputLabel, Select, MenuItem, SelectChangeEvent
} from '@mui/material';
import {
  ArrowForward as ArrowBackIcon,
  Event as EventIcon,
  Person as PersonIcon,
  Description as DescIcon,
  CheckCircleOutline as SuccessIcon
} from '@mui/icons-material';
import LoadingSpinner from '../components/LoadingSpinner';

interface AdminActionsPanelProps {
  ticket: Ticket;
  statuses: Status[];
  users: User[];
}

export default function TicketDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { currentTicket: ticket, loading, error, statuses, users } = useSelector((state: RootState) => state.tickets);

  const { control, handleSubmit, reset } = useForm<CreateCommentRequest>({
    defaultValues: { content: '' },
  });

  const onCommentSubmit = (data: CreateCommentRequest) => {
    if (id) {
      dispatch(addComment({ ticketId: Number(id), commentData: data }));
      reset();
    }
  };

  useEffect(() => {
    if (id) {
      dispatch(fetchTicketById(Number(id)));
      if (user?.role === UserRole.ADMIN) {
        dispatch(fetchUsers());
      }
    }
    return () => {
      dispatch(clearCurrentTicket());
    };
  }, [id, dispatch, user?.role]);

  if (loading && !ticket) return <LoadingSpinner fullPage />;

  if (error || !ticket) return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Alert severity="error" variant="filled" sx={{ borderRadius: 3 }}>{error || 'תקלה בטעינת הפנייה.'}</Alert>
      <Button fullWidth onClick={() => navigate('/tickets')} sx={{ mt: 2 }}>חזרה לרשימה</Button>
    </Container>
  );

  const isClosed = ticket.status_name?.toLowerCase().includes('סגור');

  return (
    <Fade in timeout={500}>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/tickets')}
          sx={{ mb: 3, fontWeight: 700, color: 'text.secondary' }}
        >
          חזרה לרשימה
        </Button>

        <Paper elevation={0} sx={{ borderRadius: 5, border: '1px solid #f1f5f9', overflow: 'hidden', boxShadow: '0 15px 40px rgba(0,0,0,0.04)' }}>
          
          <Box sx={{ bgcolor: '#f8fafc', p: 4, borderBottom: '1px solid #f1f5f9' }}>
            <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
              <Box>
                <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
                  <Typography variant="caption" sx={{ bgcolor: 'primary.main', color: 'white', px: 1.2, py: 0.4, borderRadius: 1.5, fontWeight: 800 }}>
                    #{ticket.id}
                  </Typography>
                  <Chip label={ticket.status_name} size="small" color={isClosed ? "success" : "primary"} sx={{ fontWeight: 800 }} />
                </Stack>
                <Typography variant="h4" fontWeight="900" color="#1e293b">{ticket.subject}</Typography>
              </Box>
              
              {!isClosed && user?.role !== UserRole.CUSTOMER && (
                <Button variant="contained" color="success" startIcon={<SuccessIcon />} sx={{ borderRadius: 3, height: 'fit-content', px: 3, fontWeight: 800 }}>
                  סגירת פנייה
                </Button>
              )}
            </Stack>
          </Box>

          <Box sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
              
              <Box sx={{ flex: 2 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                  <DescIcon color="primary" />
                  <Typography variant="h6" fontWeight="800">תיאור המקרה</Typography>
                </Stack>
                <Typography sx={{ bgcolor: '#f8fafc', p: 3, borderRadius: 3, border: '1px solid #f1f5f9', whiteSpace: 'pre-wrap', lineHeight: 1.8, color: '#475569' }}>
                  {ticket.description}
                </Typography>
              </Box>

              <Box sx={{ flex: 1, minWidth: { md: '250px' } }}>
                <Card variant="outlined" sx={{ borderRadius: 3, bgcolor: '#fbfcfd' }}>
                  <CardContent>
                    <Typography variant="caption" fontWeight="800" color="text.disabled" sx={{ display: 'block', mb: 2 }}>פרטי מערכת</Typography>
                    <Stack spacing={2.5}>
                      <InfoRow icon={<PersonIcon fontSize="small" />} label="מגיש" value={ticket.user_name || 'לא ידוע'} />
                      <Divider />
                      <InfoRow icon={<EventIcon fontSize="small" />} label="תאריך פתיחה" value={new Date(ticket.created_at).toLocaleDateString('he-IL')} />
                      {ticket.assigned_to_name && (
                        <>
                          <Divider />
                          <InfoRow icon={<PersonIcon fontSize="small" />} label="מוקצה ל" value={ticket.assigned_to_name} />
                        </>
                      )}
                    </Stack>
                  </CardContent>
                </Card>
              </Box>

            </Box>
          </Box>

          <Divider />

          <Box sx={{ p: 4 }}>
            <Typography variant="h6" fontWeight="800" sx={{ mb: 3 }}>היסטוריית תגובות</Typography>
            <Stack spacing={3}>
              {ticket.comments && ticket.comments.length > 0 ? (
                ticket.comments.map(comment => (
                  <Card key={comment.id} variant="outlined" sx={{ borderRadius: 3, bgcolor: '#fbfcfd' }}>
                    <CardContent>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                        <Typography variant="body2" fontWeight="700">{comment.author_name}</Typography>
                        <Typography variant="caption" color="text.secondary">{new Date(comment.created_at).toLocaleString('he-IL')}</Typography>
                      </Stack>
                      <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>{comment.content}</Typography>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Typography color="text.secondary">אין תגובות להצגה.</Typography>
              )}
            </Stack>

            <Box component="form" onSubmit={handleSubmit(onCommentSubmit)} sx={{ mt: 4 }}>
              <Stack spacing={2}>
                <Controller
                  name="content"
                  control={control}
                  rules={{ required: 'לא ניתן לשלוח תגובה ריקה' }}
                  render={({ field, fieldState }) => (
                    <TextField
                      {...field}
                      label="הוסף תגובה חדשה"
                      multiline
                      rows={3}
                      fullWidth
                      variant="filled"
                      error={!!fieldState.error}
                      helperText={fieldState.error?.message}
                      sx={{ bgcolor: '#f8fafc', borderRadius: 3, '& .MuiInputBase-root': { padding: 2 } }}
                    />
                  )}
                />
                <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start', fontWeight: 700, borderRadius: 2 }}>
                  שליחת תגובה
                </Button>
              </Stack>
            </Box>
          </Box>

          {(user?.role === UserRole.ADMIN || user?.role === UserRole.AGENT) && ticket && (
            <Box sx={{ p: 4, bgcolor: '#f8fafc', borderTop: '1px solid #f1f5f9' }}>
              <Typography variant="h6" fontWeight="800" sx={{ mb: 2 }}>פעולות ניהול</Typography>
              <AdminActionsPanel ticket={ticket} statuses={statuses} users={users} />
            </Box>
          )}
        </Paper>
      </Container>
    </Fade>
  );
}

const AdminActionsPanel = ({ ticket, statuses, users }: AdminActionsPanelProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const [selectedStatus, setSelectedStatus] = useState<number | ''>(ticket.status_id || '');
  const [selectedAgent, setSelectedAgent] = useState<number | ''>(ticket.assigned_to || '');

  const handleUpdate = () => {
    const data: UpdateTicketRequest = {};
    if (selectedStatus && selectedStatus !== ticket.status_id) {
      data.status_id = selectedStatus;
    }
    if (user?.role === UserRole.ADMIN && selectedAgent && selectedAgent !== ticket.assigned_to) {
      data.assigned_to = selectedAgent;
    }
    
    if (Object.keys(data).length > 0) {
      dispatch(updateTicket({ id: ticket.id, data }));
    }
  };

  return (
    <Stack spacing={2}>
      <FormControl fullWidth>
        <InputLabel>שינוי סטטוס</InputLabel>
        <Select
          value={selectedStatus}
          label="שינוי סטטוס"
          onChange={(e: SelectChangeEvent<number | ''>) => setSelectedStatus(e.target.value as number)}
        >
          {statuses.map((s: Status) => <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>)}
        </Select>
      </FormControl>
      {user?.role === UserRole.ADMIN && (
        <FormControl fullWidth>
          <InputLabel>הקצאה לסוכן</InputLabel>
          <Select
            value={selectedAgent}
            label="הקצאה לסוכן"
            onChange={(e: SelectChangeEvent<number | ''>) => setSelectedAgent(e.target.value as number)}
          >
            {users.filter((u: User) => u.role === UserRole.AGENT).map((agent: User) => (
              <MenuItem key={agent.id} value={agent.id}>{agent.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
      )}
      <Button onClick={handleUpdate} variant="contained">עדכון פנייה</Button>
    </Stack>
  );
};

function InfoRow({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center">
      <Box sx={{ color: 'primary.main', display: 'flex' }}>{icon}</Box>
      <Box>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1 }}>{label}</Typography>
        <Typography variant="body2" fontWeight="700">{value}</Typography>
      </Box>
    </Stack>
  );
}