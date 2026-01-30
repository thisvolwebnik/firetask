import { Box, Container, Paper, Typography } from "@mui/material";
import TaskIcon from "@mui/icons-material/Task";
import AuthButtons from "./components/AuthButtons.tsx";

function App() {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          textAlign: "center",
          my: 4,
          padding: 3,
        }}
      >
        {/* Заголовок с иконкой */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <TaskIcon sx={{ fontSize: 40, color: "primary.main", mr: 2 }} />
          <Typography variant="h2" component="h1" gutterBottom>
            FireTask Manager
          </Typography>
        </Box>

        <Typography variant="h5" color="text.secondary" paragraph>
          Управляйте задачами с безопасной аутентификацией
        </Typography>

        {/* Блок с аутентификацией */}
        <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
          <AuthButtons />
        </Paper>
      </Box>
    </Container>
  );
}

export default App;
