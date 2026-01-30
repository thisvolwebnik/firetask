import * as React from "react";
import { useState } from "react";
import { logout, signInWithGoogle } from "../api/firebase.ts";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";

const AuthButtons: React.FC = () => {
  const [loading, setLoading] = useState<"google" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    try {
      setLoading("google");
      setError(null);

      const user = await signInWithGoogle();
      console.log("Good login! User: ", user);
      alert(`Welcome, ${user.displayName}!`);
    } catch (error: unknown) {
      console.log("Error login", error);
      // setError(error.message || "There was an error logging in.");
    } finally {
      setLoading(null);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      console.log("Successful exit");
      alert("Goodbye!");
    } catch (error: unknown) {
      console.log("Exit error:", error);
      // setError(error.message || "An error occurred while exiting");
    }
  };
  return (
    <Box
      sx={{
        maxWidth: 400,
        margin: "0 auto",
        padding: 3,
        border: "1px solid #e0e0e0",
        borderRadius: 2,
        boxShadow: 3,
        backgroundColor: "white",
      }}
    >
      <Typography variant="h5" component="h2" gutterBottom align="center">
        Вход в FireTask Manager
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {/* Кнопка входа через Google */}
        <Button
          variant="contained"
          onClick={handleGoogleSignIn}
          disabled={loading !== null}
          startIcon={
            loading === "google" ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <GoogleIcon />
            )
          }
          sx={{
            backgroundColor: "#4285F4",
            "&:hover": { backgroundColor: "#357AE8" },
          }}
        >
          {loading === "google" ? "Вход..." : "Войти через Google"}
        </Button>

        {/* Кнопка выхода */}
        <Button
          variant="outlined"
          onClick={handleLogout}
          startIcon={<ExitToAppIcon />}
          sx={{ mt: 2 }}
        >
          Выйти
        </Button>
      </Box>
    </Box>
  );
};

export default AuthButtons;
