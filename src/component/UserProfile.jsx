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
import SchoolIcon from "@mui/icons-material/School";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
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
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Grid container spacing={3}>
        {/* Left Profile Card */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              textAlign: "center",
              borderRadius: 4,
              border: "1px solid #A7F3D0",
              background: "linear-gradient(180deg, #064E3B 0%, #047857 100%)",
              color: "#FFFFFF",
              boxShadow: "0 16px 36px rgba(6, 78, 59, 0.16)",
            }}
          >
            <Avatar
              sx={{
                width: 100,
                height: 100,
                mx: "auto",
                mb: 2,
                bgcolor: "#10B981",
                color: "#042F24",
                fontSize: "2rem",
                fontWeight: 800,
                border: "3px solid #A7F3D0",
              }}
            >
              {initials}
            </Avatar>
            <Typography variant="h5" fontWeight={800}>
              {user.fullName}
            </Typography>
            <Typography variant="body2" sx={{ color: "#A7F3D0", mb: 2 }}>
              @{user.userName}
            </Typography>
            <Chip
              icon={<SchoolIcon sx={{ color: "#042F24 !important" }} />}
              label={user.Class}
              sx={{ bgcolor: "#34D399", color: "#042F24", fontWeight: 700, mb: 3 }}
            />

            <Divider sx={{ borderColor: "rgba(167, 243, 208, 0.25)", mb: 2.5 }} />

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
              <Button
                fullWidth
                variant="contained"
                onClick={() => navigate("/pre_board")}
                sx={{
                  bgcolor: "#10B981",
                  color: "#042F24",
                  fontWeight: 700,
                  "&:hover": { bgcolor: "#34D399" },
                }}
              >
                Pre-Board Registration
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<LogoutIcon />}
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                sx={{
                  color: "#ECFDF5",
                  borderColor: "rgba(167, 243, 208, 0.45)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.1)", borderColor: "#FFFFFF" },
                }}
              >
                Sign Out
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Right Details */}
        <Grid item xs={12} md={8} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {/* Personal Details */}
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: 4,
              border: "1px solid #D1FAE5",
              bgcolor: "#FFFFFF",
            }}
          >
            <Typography variant="h6" fontWeight={800} color="#064E3B" gutterBottom>
              Student Information
            </Typography>
            <Divider sx={{ mb: 2.5, borderColor: "#ECFDF5" }} />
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
                  <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: "#F4FAF7", border: "1px solid #E6F4ED" }}>
                    <Typography variant="caption" color="#3F6254" fontWeight={600}>
                      {item.label}
                    </Typography>
                    <Typography variant="body1" fontWeight={700} color="#0F291E">
                      {item.value || "N/A"}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>

          {/* Pre-Board Registrations */}
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: 4,
              border: "1px solid #D1FAE5",
              bgcolor: "#FFFFFF",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <AssignmentTurnedInIcon sx={{ color: "#059669" }} />
                <Typography variant="h6" fontWeight={800} color="#064E3B">
                  Pre-Board Registrations ({registrations.length})
                </Typography>
              </Box>
              <Button size="small" variant="outlined" onClick={() => navigate("/pre_board")}>
                + New Form
              </Button>
            </Box>

            {registrations.length === 0 ? (
              <Typography variant="body2" color="#3F6254">
                You haven&apos;t submitted a Pre-Board Exam registration yet.
              </Typography>
            ) : (
              <Grid container spacing={2}>
                {registrations.map((reg, idx) => (
                  <Grid item xs={12} key={reg._id || idx}>
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 2.5,
                        bgcolor: "#ECFDF5",
                        border: "1px solid #A7F3D0",
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <Box>
                        <Typography variant="subtitle1" fontWeight={700} color="#064E3B">
                          {reg.Class} — {reg.field} ({reg.institution})
                        </Typography>
                        <Typography variant="body2" color="#3F6254">
                          Guardian: {reg.guardianName} ({reg.relationship}) • CNIC: {reg.cnic}
                        </Typography>
                      </Box>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Chip label="Submitted" size="small" sx={{ bgcolor: "#10B981", color: "#042F24", fontWeight: 700 }} />
                        {reg.images?.[0] && (
                          <Button
                            size="small"
                            variant="outlined"
                            component="a"
                            href={`${API_BASE}/${reg.images[0]}`}
                            target="_blank"
                          >
                            View Receipt
                          </Button>
                        )}
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            )}
          </Paper>

          {/* Marksheets */}
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: 4,
              border: "1px solid #D1FAE5",
              bgcolor: "#FFFFFF",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <EmojiEventsIcon sx={{ color: "#059669" }} />
              <Typography variant="h6" fontWeight={800} color="#064E3B">
                Published Results ({marksheets.length})
              </Typography>
            </Box>

            {marksheets.length === 0 ? (
              <Typography variant="body2" color="#3F6254">
                No exam results have been published to your account yet.
              </Typography>
            ) : (
              <Grid container spacing={2}>
                {marksheets.map((ms, idx) => (
                  <Grid item xs={12} sm={6} key={ms._id || idx}>
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 2.5,
                        bgcolor: "#F4FAF7",
                        border: "1px solid #A7F3D0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Box>
                        <Typography variant="subtitle1" fontWeight={700} color="#064E3B">
                          Roll No: {ms.rollno}
                        </Typography>
                        <Typography variant="body2" color="#3F6254">
                          Exam Year: {ms.examinationYear}
                        </Typography>
                      </Box>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() =>
                          navigate("/marksheet", {
                            state: {
                              RollNo: ms.rollno,
                              ExaminationYear: ms.examinationYear,
                            },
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
