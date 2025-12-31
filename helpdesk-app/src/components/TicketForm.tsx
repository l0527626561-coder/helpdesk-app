import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { RootState } from '../app/store';
import { CreateTicketRequest, Priority } from '../types/index';
import { 
  Box, TextField, Button, Typography, 
  MenuItem, Stack, CircularProgress, InputAdornment, Fade, Paper
} from '@mui/material';
import { 
  Send as SendIcon, 
  Subject as SubjectIcon, 
  Description as DescIcon,
  PriorityHigh as PriorityIcon 
} from '@mui/icons-material';

interface TicketFormProps {
  onSubmit: (data: CreateTicketRequest) => void;
  loading: boolean;
}

export default function TicketForm({ onSubmit, loading }: TicketFormProps) {
  const { priorities } = useSelector((state: RootState) => state.tickets);
  const { control, handleSubmit, formState: { errors } } = useForm<CreateTicketRequest>({
    defaultValues: {
      subject: '',
      description: '',
      priority_id: priorities[0]?.id || undefined,
    },
    mode: 'onBlur'
  });

  return (
    <Fade in timeout={600}>
      <Paper 
        elevation={0} 
        sx={{ 
          p: { xs: 3, md: 5 }, 
          borderRadius: 6, 
          maxWidth: 700, 
          mx: 'auto',
          border: '1px solid #eef0f2',
          boxShadow: '0 10px 40px rgba(0,0,0,0.04)'
        }}
      >
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h4" fontWeight="900" gutterBottom color="primary.main">
            מה שלומך היום?
          </Typography>
          <Typography variant="body1" color="text.secondary">
            נשמח לעמוד לרשותך. מלא את הפרטים ונחזור אליך בהקדם.
          </Typography>
        </Box>

        {errors.subject?.message && <Typography variant="body2" color="error.main" sx={{ mb: 3 }}>{errors.subject.message}</Typography>}
        {errors.priority_id?.message && <Typography variant="body2" color="error.main" sx={{ mb: 3 }}>{errors.priority_id.message}</Typography>}
        {errors.description?.message && <Typography variant="body2" color="error.main" sx={{ mb: 3 }}>{errors.description.message}</Typography>}

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={4}>
            <Controller
              name="subject"
              control={control}
              rules={{ required: 'שדה נושא הוא חובה' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="נושא הפנייה"
                  variant="filled"
                  fullWidth
                  disabled={loading}
                  placeholder="בכמה מילים: מה הבעיה?"
                  error={!!errors.subject}
                  helperText={errors.subject?.message}
                  InputProps={{
                    startAdornment: <InputAdornment position="start"><SubjectIcon color="primary" /></InputAdornment>,
                    disableUnderline: true,
                    sx: { borderRadius: 3, backgroundColor: '#f8fafc' }
                  }}
                />
              )}
            />

            <Controller
              name="priority_id"
              control={control}
              rules={{ required: 'יש לבחור רמת דחיפות' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="רמת דחיפות"
                  select
                  fullWidth
                  variant="filled"
                  disabled={loading || priorities.length === 0}
                  error={!!errors.priority_id}
                  helperText={errors.priority_id?.message}
                  InputProps={{
                    startAdornment: <InputAdornment position="start"><PriorityIcon color="primary" /></InputAdornment>,
                    disableUnderline: true,
                    sx: { borderRadius: 3, backgroundColor: '#f8fafc' }
                  }}
                >
                  {priorities.map((p: Priority) => (
                    <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
                  ))}
                </TextField>
              )}
            />

            <Controller
              name="description"
              control={control}
              rules={{ required: 'שדה תיאור הוא חובה' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="תיאור מפורט"
                  variant="filled"
                  fullWidth
                  multiline
                  rows={5}
                  disabled={loading}
                  placeholder="ככל שתפרט יותר, נוכל לעזור מהר יותר..."
                  error={!!errors.description}
                  helperText={errors.description?.message}
                  InputProps={{
                    startAdornment: <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1.5 }}><DescIcon color="primary" /></InputAdornment>,
                    disableUnderline: true,
                    sx: { borderRadius: 3, backgroundColor: '#f8fafc' }
                  }}
                />
              )}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              sx={{ 
                py: 2, 
                fontWeight: '900', 
                borderRadius: 4,
                fontSize: '1.1rem',
                textTransform: 'none',
                boxShadow: '0 8px 20px rgba(63, 81, 181, 0.2)',
                transition: '0.3s',
                '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 12px 25px rgba(63, 81, 181, 0.3)' }
              }}
              startIcon={loading ? <CircularProgress size={24} color="inherit" /> : <SendIcon />}
            >
              {loading ? 'מייצר פנייה...' : 'שליחת הפנייה לצוות'}
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Fade>
  );
}