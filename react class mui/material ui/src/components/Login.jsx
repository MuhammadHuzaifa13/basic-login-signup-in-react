import * as React from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
  Link,
  Divider,
  Snackbar,
  CircularProgress,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import MuiAlert from "@mui/material/Alert";
import { useNavigate } from "react-router-dom";

const Container = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  background: "#fff", // white background
}));

const Card = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  width: "100%",
  maxWidth: "400px",
  background: "#fff", // white background for the card
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
}));

const YellowButton = styled(Button)(({ theme }) => ({
  backgroundColor: "#FFEB3B", // yellow background for button
  color: "black", // black text
  '&:hover': {
    backgroundColor: "#fdd835", // darker yellow on hover
  },
}));

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [openSnackbar, setOpenSnackbar] = React.useState(false);

  const handleCloseSnackbar = () => setOpenSnackbar(false);

  const validateInputs = () => {
    if (!email.trim() || !password.trim()) {
      setError("Email and password are required");
      setOpenSnackbar(true);
      return false;
    }
    return true;
  };

  const handleSubmit = (event) => {
  event.preventDefault();
  setLoading(true);
  setError("");

  const savedUser = JSON.parse(localStorage.getItem("userData"));

  setTimeout(() => {
    setLoading(false);
    if (savedUser && email === savedUser.email && password === savedUser.password) {
      localStorage.setItem("userEmail", email);
      navigate("/dashboard");
    } else {
      setError("Invalid email or password. Please try again.");
      setOpenSnackbar(true);
    }
  }, 1000);
};


  return (
    <Container>
      <Card>
        <Typography variant="h5" align="center" gutterBottom>
          Sign In
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            required
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <FormControlLabel control={<Checkbox />} label="Remember me" />
          <YellowButton type="submit" fullWidth disabled={loading}>
            {loading ? <CircularProgress size={24} /> : "Sign In"}
          </YellowButton>
        </form>

        <Link href="#" variant="body2" sx={{ display: "block", textAlign: "center", mt: 2 }}>
          Forgot your password?
        </Link>

        <Divider sx={{ my: 2 }}>OR</Divider>

        {/* If you want to keep Google sign in, you'll need to add your own implementation here */}
        
        <Typography sx={{ textAlign: "center", mt: 2 }}>
          Don't have an account?{" "}
          <Link href="/signup" variant="body2">
            Sign up
          </Link>
        </Typography>
      </Card>

      {/* Snackbar for Error Messages */}
      <Snackbar open={openSnackbar} autoHideDuration={4000} onClose={handleCloseSnackbar}>
        <MuiAlert onClose={handleCloseSnackbar} severity="error" sx={{ width: "100%" }}>
          {error}
        </MuiAlert>
      </Snackbar>
    </Container>
  );
}
