import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
  CircularProgress,
  Link,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuthStore, API_BASE } from "../authContext/auth";

const SignIn = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!userName.trim() || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/user/login`, {
        userName: userName.trim(),
        password,
      });

      if (response.data?.status && response.data?.token) {
        const ok = await login(response.data);
        if (ok) {
          navigate("/profile");
        } else {
          setError("Could not load user session. Please try again.");
        }
      } else {
        setError(response.data?.message || "Invalid credentials");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Sign in failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "82vh",
        display: "flex",
        alignItems: "center",
        py: 6,
        background: "radial-gradient(circle at top right, #D1FAE5 0%, #F4FAF7 55%, #ECFDF5 100%)",
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 4,
            border: "1px solid #A7F3D0",
            boxShadow: "0 20px 45px rgba(6, 78, 59, 0.12)",
          }}
        >
          <Box textAlign="center" mb={3}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: "16px",
                background: "linear-gradient(135deg, #064E3B 0%, #10B981 100%)",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <LockOutlinedIcon fontSize="medium" />
            </Box>
            <Typography variant="h5" fontWeight={800} color="#064E3B">
              Welcome Back
            </Typography>
            <Typography variant="body2" color="#3F6254" mt={0.5}>
              Sign in to your IYEF student account
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2.2 }}>
            <TextField
              fullWidth
              label="Username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutlineIcon sx={{ color: "#059669" }} />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword((p) => !p)} edge="end">
                      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={loading}
              sx={{
                py: 1.4,
                fontWeight: 700,
                background: "linear-gradient(90deg, #064E3B 0%, #059669 100%)",
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
            </Button>
          </Box>

          <Typography variant="body2" align="center" sx={{ mt: 3, color: "#3F6254" }}>
            Don&apos;t have an account?{" "}
            <Link
              component="button"
              onClick={() => navigate("/signup")}
              underline="hover"
              sx={{ color: "#059669", fontWeight: 700 }}
            >
              Create one
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default SignIn;
