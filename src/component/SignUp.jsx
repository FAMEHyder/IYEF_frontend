import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  TextField,
  Typography,
  MenuItem,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
  Link,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE } from "../authContext/auth";
import logo from "../image/navbarLogo.png";

const classOptions = ["9th Arts", "10th Arts", "9th Science", "10th Science"];

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    Class: "",
    address: "",
    userName: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const missing = Object.values(formData).some((v) => !String(v).trim());
    if (missing) {
      setError("Please fill out all fields.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/user/register`, formData);
      if (response.data?.status) {
        setSuccess(true);
        setTimeout(() => navigate("/signin"), 1200);
      } else {
        setError(response.data?.message || "Registration failed.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "86vh", display: "flex", alignItems: "center", py: { xs: 4, md: 6 } }}>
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
            <Grid
              item
              xs={12}
              md={4.5}
              sx={{
                bgcolor: "#081C15",
                color: "#EDF6F0",
                p: { xs: 3.5, md: 4 },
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
                  Student Enrollment
                </Typography>
                <Typography variant="h4" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700, color: "#FFFFFF", mb: 1.5 }}>
                  Join the IYEF Academic Network.
                </Typography>
                <Typography variant="body2" sx={{ color: "rgba(216, 243, 220, 0.75)", lineHeight: 1.7 }}>
                  Create your student profile to register for Pre-Board examinations and receive
                  verified digital results.
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ color: "rgba(216, 243, 220, 0.55)", mt: 4 }}>
                9th & 10th Science / Arts
              </Typography>
            </Grid>

            <Grid item xs={12} md={7.5} sx={{ p: { xs: 3.5, md: 4.5 }, bgcolor: "#FFFFFF" }}>
              <Typography variant="h5" fontWeight={800} color="#081C15" mb={0.5}>
                Create Account
              </Typography>
              <Typography variant="body2" color="#4A6358" mb={3}>
                Fill in your academic details below
              </Typography>

              {error && (
                <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
                  {error}
                </Alert>
              )}
              {success && (
                <Alert severity="success" sx={{ mb: 2.5, borderRadius: 2 }}>
                  Account created! Redirecting to Sign In...
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Username" name="userName" value={formData.userName} onChange={handleChange} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Date of Birth"
                      name="dob"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={formData.dob}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField select fullWidth label="Class" name="Class" value={formData.Class} onChange={handleChange}>
                      {classOptions.map((c) => (
                        <MenuItem key={c} value={c}>
                          {c}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Address" name="address" value={formData.address} onChange={handleChange} />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={handleChange}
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
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      fullWidth
                      disabled={loading}
                      endIcon={!loading && <ArrowForwardIcon fontSize="small" />}
                      sx={{ py: 1.35, mt: 0.5 }}
                    >
                      {loading ? <CircularProgress size={22} color="inherit" /> : "Create Student Account"}
                    </Button>
                  </Grid>
                </Grid>
              </Box>

              <Typography variant="body2" sx={{ mt: 3, color: "#4A6358" }}>
                Already have an account?{" "}
                <Link
                  component="button"
                  onClick={() => navigate("/signin")}
                  underline="hover"
                  sx={{ color: "#1B4332", fontWeight: 700 }}
                >
                  Sign In
                </Link>
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default SignUp;
