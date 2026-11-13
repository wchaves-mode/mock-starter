import { Container, Typography } from '@mui/material';
import EventsPage from './events/EventsPage';

export default function App() {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" component="h1">
        Upcoming events
      </Typography>
      <EventsPage />
    </Container>
  );
}
