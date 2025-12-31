import { useNavigate } from 'react-router-dom';
import { 
  TableRow, 
  TableCell, 
  Chip, 
  IconButton, 
  Typography,
  Tooltip,
  Box,
  Stack
} from '@mui/material';
import { 
  OpenInNew as OpenIcon,
  AccessTime as TimeIcon 
} from '@mui/icons-material';
import { Ticket } from '../types';

const getStatusStyles = (status: string | null) => {
  const s = status?.toLowerCase() || '';
  if (s.includes('open') || s.includes('new') || s.includes('פתוח')) 
    return { label: 'פתוח', color: '#f43f5e', bg: '#fff1f2' };
  if (s.includes('progress') || s.includes('טיפול')) 
    return { label: 'בטיפול', color: '#f59e0b', bg: '#fffbeb' };
  if (s.includes('closed') || s.includes('resolved') || s.includes('סגור')) 
    return { label: 'סגור', color: '#10b981', bg: '#ecfdf5' };
  
  return { label: status || 'לא ידוע', color: '#64748b', bg: '#f8fafc' };
};

const getPriorityDetails = (priority: string | null) => {
  const p = priority?.toLowerCase() || '';
  if (p.includes('high') || p.includes('דחוף')) return { color: '#ef4444', label: 'דחוף' };
  if (p.includes('medium') || p.includes('בינוני')) return { color: '#f97316', label: 'בינוני' };
  return { color: '#22c55e', label: 'רגיל' };
};

export default function TicketItem({ ticket }: { ticket: Ticket }) {
  const navigate = useNavigate();
  const status = getStatusStyles(ticket.status_name);
  const priority = getPriorityDetails(ticket.priority_name);

  // פורמט תאריך נקי
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: '2-digit' });
  };

  return (
    <TableRow 
      hover 
      onClick={() => navigate(`/tickets/${ticket.id}`)}
      sx={{ 
        cursor: 'pointer',
        '& td': { borderBottom: '1px solid #f1f5f9', py: 2 },
        transition: 'background-color 0.2s',
        '&:hover': { bgcolor: '#f8fafc !important' }
      }}
    >
      {/* מזהה ייחודי עם עיצוב Badge */}
      <TableCell>
        <Typography variant="caption" sx={{ 
          bgcolor: '#e2e8f0', 
          color: '#475569', 
          px: 1, py: 0.5, 
          borderRadius: 1.5, 
          fontWeight: 700 
        }}>
          #{ticket.id}
        </Typography>
      </TableCell>

      {/* נושא הפנייה */}
      <TableCell sx={{ minWidth: 200 }}>
        <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>
          {ticket.subject || 'ללא נושא'}
        </Typography>
      </TableCell>

      {/* סטטוס מעוצב (Soft UI) */}
      <TableCell>
        <Box sx={{ 
          display: 'inline-flex', 
          px: 1.5, py: 0.5, 
          borderRadius: '20px', 
          bgcolor: status.bg, 
          color: status.color,
          fontSize: '0.75rem',
          fontWeight: 800,
          border: `1px solid ${status.color}20`
        }}>
          {status.label}
        </Box>
      </TableCell>

      {/* עדיפות עם בר צבעוני */}
      <TableCell>
        <Stack direction="row" spacing={1} alignItems="center">
          <Box sx={{ width: 4, height: 16, borderRadius: 2, bgcolor: priority.color }} />
          <Typography variant="caption" fontWeight="600" color="text.secondary">
            {priority.label}
          </Typography>
        </Stack>
      </TableCell>

      {/* תאריך יצירה */}
      <TableCell>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'text.disabled' }}>
          <TimeIcon sx={{ fontSize: 14 }} />
          <Typography variant="caption" fontWeight="500">
            {formatDate(ticket.created_at)}
          </Typography>
        </Stack>
      </TableCell>

      {/* כפתור פעולה מהיר */}
      <TableCell align="right">
        <Tooltip title="פתח פנייה">
          <IconButton size="small" sx={{ 
            color: 'primary.main',
            bgcolor: '#f0f4ff',
            '&:hover': { bgcolor: 'primary.main', color: 'white' }
          }}>
            <OpenIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>
      </TableCell>
    </TableRow>
  );
}