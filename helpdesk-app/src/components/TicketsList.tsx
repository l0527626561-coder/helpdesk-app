import { 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper, 
  Typography, 
  Box,
  Stack,
  Fade
} from '@mui/material';
import TicketItem from './TicketItem';
import { 
  AssignmentLateOutlined as NoDataIcon,
  SearchOff as SearchOffIcon 
} from '@mui/icons-material';
import { Ticket } from '../types';

interface TicketsListProps {
  tickets: Ticket[];
}

export default function TicketsList({ tickets }: TicketsListProps) {
  
  // תצוגה מרהיבה למצב שבו אין נתונים
  if (!tickets || tickets.length === 0) {
    return (
      <Fade in timeout={500}>
        <Paper 
          elevation={0} 
          sx={{ 
            textAlign: 'center', 
            py: 12, 
            borderRadius: 6, 
            border: '2px dashed #e2e8f0',
            bgcolor: '#f8fafc',
            mt: 2
          }}
        >
          <Stack alignItems="center" spacing={2}>
            <Box sx={{ 
              p: 2, 
              bgcolor: 'white', 
              borderRadius: '50%', 
              boxShadow: '0 10px 25px rgba(0,0,0,0.05)' 
            }}>
              <SearchOffIcon sx={{ fontSize: 48, color: '#94a3b8' }} />
            </Box>
            <Box>
              <Typography variant="h5" fontWeight="900" color="text.primary" gutterBottom>
                לא מצאנו כלום...
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400, mx: 'auto' }}>
                נראה שאין פניות שתואמות לחיפוש שלך, או שפשוט הכל מטופל!
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Fade>
    );
  }

  return (
    <TableContainer 
      component={Paper} 
      elevation={0} 
      sx={{ 
        borderRadius: 5, 
        border: '1px solid #f1f5f9',
        boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
        overflow: 'hidden',
        mt: 2
      }}
    >
      <Table sx={{ minWidth: 650 }} stickyHeader>
        <TableHead>
          <TableRow>
            {[
              { label: 'ID', width: '80px' },
              { label: 'נושא הפנייה', width: 'auto' },
              { label: 'סטטוס', width: '130px' },
              { label: 'עדיפות', width: '120px' },
              { label: 'תאריך יצירה', width: '130px' },
              { label: '', width: '80px' }
            ].map((head, index) => (
              <TableCell 
                key={index}
                sx={{ 
                  bgcolor: '#f8fafc', 
                  color: '#64748b', 
                  fontWeight: 800, 
                  fontSize: '0.85rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  py: 2.5,
                  width: head.width,
                  borderBottom: '2px solid #f1f5f9'
                }}
                align={head.label === '' ? 'center' : 'right'}
              >
                {head.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {tickets.map((ticket, index) => (
            <Fade in timeout={300 + index * 50} key={ticket.id}>
              {/* רכיב ה-TicketItem שקיבלנו קודם */}
              <Box component="span" sx={{ display: 'table-row-group' }}>
                 <TicketItem ticket={ticket} />
              </Box>
            </Fade>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}