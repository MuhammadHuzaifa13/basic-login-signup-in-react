import * as React from "react";
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  FormLabel,
  Link,
  TextField,
  Typography,
  Stack,
  Card as MuiCard,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

const Card = styled(MuiCard)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignSelf: "center",
  width: "100%",
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: "auto",
  boxShadow: theme.shadows[5],
  background: "#fff",
  [theme.breakpoints.up("sm")]: {
    width: "450px",
  },
}));

const SignUpContainer = styled(Stack)(({ theme }) => ({
  minHeight: "100vh",
  padding: theme.spacing(2),
  [theme.breakpoints.up("sm")]: {
    padding: theme.spacing(4),
  },
}));

const YellowButton = styled(Button)(({ theme }) => ({
  backgroundColor: "#FFEB3B",
  color: "black",
  '&:hover': {
    backgroundColor: "#fdd835",
  },
}));

export default function SignUp() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState({});
  const navigate = useNavigate();

  const validateInputs = () => {
    let errors = {};
    if (!name.trim()) errors.name = "Full name is required";
    if (!email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      errors.email = "Invalid email format";
    }
    if (!password.trim()) {
      errors.password = "Password is required";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }
    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

 const handleSubmit = (event) => {
  event.preventDefault();
  if (!validateInputs()) return;
  const userData = { name, email, password };
  localStorage.setItem("userData", JSON.stringify(userData));

  navigate("/");
};

  return (
    <SignUpContainer direction="column" justifyContent="center">
      <Card variant="outlined">
        <Typography component="h1" variant="h4">Sign up</Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <FormLabel htmlFor="name">Full Name</FormLabel>
          <TextField
            fullWidth
            id="name"
            placeholder="Jon Snow"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={!!errors.name}
            helperText={errors.name}
          />

          <FormLabel htmlFor="email">Email</FormLabel>
          <TextField
            fullWidth
            id="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!errors.email}
            helperText={errors.email}
          />

          <FormLabel htmlFor="password">Password</FormLabel>
          <TextField
            fullWidth
            id="password"
            type="password"
            placeholder="••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!errors.password}
            helperText={errors.password}
          />

          <FormControlLabel control={<Checkbox color="primary" />} label="I want to receive updates via email." />
          <YellowButton type="submit" fullWidth>Sign up</YellowButton>
        </Box>

        <Divider>
          <Typography sx={{ color: "text.secondary" }}>or</Typography>
        </Divider>

        {/* You can implement other login methods if needed */}
        
        <Typography sx={{ textAlign: "center", mt: 2 }}>
          Already have an account?{" "}
          <Link href="/" variant="body2">Sign in</Link>
        </Typography>
      </Card>
    </SignUpContainer>
  );
}
