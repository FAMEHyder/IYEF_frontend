import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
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
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuthStore, API_BASE } from "../authContext/auth";
import logo from "../image/navbarLogo.png";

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
    <Box sx={{ minHeight: "84vh", display: "flex", alignItems: "center", py: { xs: 4, md: 6 } }}>
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            border: "1px solid #DCE7E0",
            boxShadow: "0 24px 50px rgba(8, 28, 21, 0.08)",
          }}
        >
          <Grid container>
            {/* Left Editorial Brand Panel */}
            <Grid
              item
              xs={12}
              md={5}
              sx={{
                bgcolor: "#081C15",
                color: "#EDF6F0",
                p: { xs: 3.5, md: 4.5 },
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Box
                  component="img"
                  src={logo}
                  alt="IYEF"
                  sx={{ width: 48, height: 48, borderRadius: "50%", border: "1.5px solid #52B788", bgcolor: "#FFF", mb: 3 }}
                />
                <Typography
                  variant="caption"
                  sx={{ color: "#74C69D", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", display: "block", mb: 1 }}
                >
                  Student Portal
                </Typography>
                <Typography variant="h4" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700, color: "#FFFFFF", mb: 1.5 }}>
                  Welcome back to IYEF.
                </Typography>
                <Typography variant="body2" sx={{ color: "rgba(216, 243, 220, 0.75)", lineHeight: 1.7 }}>
                  Access your Pre-Board examination registrations, verify fee receipts, and download
                  official marksheets.
                </Typography>
              </Box>

              <Typography variant="caption" sx={{ color: "rgba(216, 243, 220, 0.55)", mt: 4 }}>
                Roundu, Skardu • Gilgit-Baltistan
              </Typography>
            </Grid>

            {/* Right Form Panel */}
            <Grid item xs={12} md={7} sx={{ p: { xs: 3.5, md: 5 }, bgcolor: "#FFFFFF" }}>
              <Typography variant="h5" fontWeight={800} color="#081C15" mb={0.5}>
                Sign In
              </Typography>
              <Typography variant="body2" color="#4A6358" mb={3}>
                Enter your student credentials to continue
              </Typography>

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
                          {showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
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
                  endIcon={!loading && <ArrowForwardIcon fontSize="small" />}
                  sx={{ py: 1.35, mt: 0.5 }}
                >
                  {loading ? <CircularProgress size={22} color="inherit" /> : "Sign In"}
                </Button>
              </Box>

              <Typography variant="body2" sx={{ mt: 3, color: "#4A6358" }}>
                New to IYEF?{" "}
                <Link
                  component="button"
                  onClick={() => navigate("/signup")}
                  underline="hover"
                  sx={{ color: "#1B4332", fontWeight: 700 }}
                >
                  Create a student account
                </Link>
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default SignIn;
