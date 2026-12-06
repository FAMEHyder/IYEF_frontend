import { useEffect } from "react";
import { useAuthStore, API_BASE } from "../authContext/auth";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Avatar,
  Grid,
  Paper,
  Container,
  Chip,
  Button,
  Divider,
  CircularProgress,
} from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import LogoutIcon from "@mui/icons-material/Logout";

const UserProfile = () => {
  const { user, initializing, logout, fetchUserData } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user && !initializing) {
      navigate("/signin");
    }
  }, [user, initializing, navigate]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  if (initializing || !user) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="65vh">
        <CircularProgress color="primary" />
      </Box>
    );
  }

  const initials = user.fullName
    ? user.fullName
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "ST";

  const registrations = Array.isArray(user.Registration) ? user.Registration : [];
  const marksheets = Array.isArray(user.Marksheet) ? user.Marksheet : [];

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Box mb={4}>
        <Typography
          variant="caption"
          sx={{ color: "#2D6A4F", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", display: "block", mb: 0.5 }}
        >
          Student Dashboard
        </Typography>
        <Typography variant="h3" sx={{ color: "#081C15", fontSize: { xs: "2rem", md: "2.5rem" } }}>
          Academic Profile
        </Typography>
      </Box>

      <Grid container spacing={3.5}>
        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: 3.5,
              bgcolor: "#081C15",
              color: "#EDF6F0",
              border: "1px solid #1B4332",
            }}
          >
            <Avatar
              sx={{
                width: 84,
                height: 84,
                mb: 2,
                bgcolor: "#1B4332",
                color: "#D8F3DC",
                fontSize: "1.7rem",
                fontWeight: 800,
                border: "2px solid #52B788",
              }}
            >
              {initials}
            </Avatar>
            <Typography variant="h5" fontWeight={700} color="#FFFFFF">
              {user.fullName}
            </Typography>
            <Typography variant="body2" sx={{ color: "#74C69D", mb: 2 }}>
              @{user.userName}
            </Typography>
            <Chip label={user.Class} size="small" sx={{ bgcolor: "#D8F3DC", color: "#081C15", fontWeight: 700, mb: 3 }} />

            <Divider sx={{ borderColor: "rgba(216, 243, 220, 0.14)", mb: 2.5 }} />

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
              <Button
                fullWidth
                variant="contained"
                onClick={() => navigate("/pre_board")}
                sx={{ bgcolor: "#52B788", color: "#081C15", fontWeight: 700, "&:hover": { bgcolor: "#74C69D" } }}
              >
                Pre-Board Registration
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<LogoutIcon fontSize="small" />}
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                sx={{
                  color: "#D8F3DC",
                  borderColor: "rgba(216, 243, 220, 0.25)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.06)", borderColor: "#D8F3DC" },
                }}
              >
                Sign Out
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <Paper elevation={0} sx={{ p: 3.5, borderRadius: 3.5, border: "1px solid #DCE7E0", bgcolor: "#FFFFFF" }}>
            <Typography variant="h6" fontWeight={700} color="#081C15" mb={2}>
              Personal Details
            </Typography>
            <Grid container spacing={2}>
              {[
                { label: "Full Name", value: user.fullName },
                { label: "Class", value: user.Class },
                { label: "Username", value: user.userName },
                { label: "Email", value: user.email },
                { label: "Date of Birth", value: user.dob },
                { label: "Address", value: user.address },
              ].map((item) => (
                <Grid item xs={12} sm={6} key={item.label}>
                  <Box sx={{ p: 1.6, borderRadius: 2, bgcolor: "#F6FBF8", border: "1px solid #E3EFE8" }}>
                    <Typography variant="caption" color="#4A6358" fontWeight={600}>
                      {item.label}
                    </Typography>
                    <Typography variant="body2" fontWeight={700} color="#081C15" mt={0.2}>
                      {item.value || "N/A"}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>

          <Paper elevation={0} sx={{ p: 3.5, borderRadius: 3.5, border: "1px solid #DCE7E0", bgcolor: "#FFFFFF" }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
              <Typography variant="h6" fontWeight={700} color="#081C15">
                Pre-Board Registrations ({registrations.length})
              </Typography>
              <Button size="small" variant="outlined" onClick={() => navigate("/pre_board")}>
                + New Form
              </Button>
            </Box>

            {registrations.length === 0 ? (
              <Typography variant="body2" color="#4A6358">
                No Pre-Board registration submitted yet.
              </Typography>
            ) : (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {registrations.map((reg, idx) => (
                  <Box
                    key={reg._id || idx}
                    sx={{
                      p: 2,
                      borderRadius: 2.5,
                      bgcolor: "#F6FBF8",
                      border: "1px solid #D3E0D8",
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle2" fontWeight={700} color="#081C15">
                        {reg.Class} — {reg.field} ({reg.institution})
                      </Typography>
                      <Typography variant="caption" color="#4A6358">
                        Guardian: {reg.guardianName} ({reg.relationship}) • CNIC: {reg.cnic}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Chip label="Submitted" size="small" sx={{ bgcolor: "#D8F3DC", color: "#1B4332", fontWeight: 700 }} />
                      {reg.images?.[0] && (
                        <Button
                          size="small"
                          variant="outlined"
                          endIcon={<ArrowOutwardIcon sx={{ fontSize: 14 }} />}
                          component="a"
                          href={`${API_BASE}/${reg.images[0]}`}
                          target="_blank"
                        >
                          Receipt
                        </Button>
                      )}
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </Paper>

          <Paper elevation={0} sx={{ p: 3.5, borderRadius: 3.5, border: "1px solid #DCE7E0", bgcolor: "#FFFFFF" }}>
            <Typography variant="h6" fontWeight={700} color="#081C15" mb={2}>
              Published Results ({marksheets.length})
            </Typography>
            {marksheets.length === 0 ? (
              <Typography variant="body2" color="#4A6358">
                No results published to your account yet.
              </Typography>
            ) : (
              <Grid container spacing={2}>
                {marksheets.map((ms, idx) => (
                  <Grid item xs={12} sm={6} key={ms._id || idx}>
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 2.5,
                        bgcolor: "#F6FBF8",
                        border: "1px solid #D3E0D8",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Box>
                        <Typography
                          variant="subtitle2"
                          sx={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, color: "#081C15" }}
                        >
                          Roll #{ms.rollno}
                        </Typography>
                        <Typography variant="caption" color="#4A6358">
                          Exam Year: {ms.examinationYear}
                        </Typography>
                      </Box>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() =>
                          navigate("/marksheet", {
                            state: { RollNo: ms.rollno, ExaminationYear: ms.examinationYear },
                          })
                        }
                      >
                        View
                      </Button>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default UserProfile;
