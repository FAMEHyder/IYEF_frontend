import { Box, Container, Grid, Paper, Typography, Chip } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import GroupsIcon from "@mui/icons-material/Groups";
import CampaignIcon from "@mui/icons-material/Campaign";
import AssignmentIcon from "@mui/icons-material/Assignment";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import NoticBoard from "../Section/noticboard.png";
import Team from "../Section/Team.png";
import Exams from "../Section/Exams.png";
import Results from "../Section/Results.png";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../authContext/auth";

export default function Section() {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const items = [
    {
      label: "Our Team",
      subtitle: "Meet the core committee & office bearers",
      image: Team,
      path: "/members",
      icon: <GroupsIcon fontSize="small" />,
      protected: false,
      accent: "#065F46",
    },
    {
      label: "Notice Board",
      subtitle: "Latest exam dates, announcements & events",
      image: NoticBoard,
      path: "/noticeboard",
      icon: <CampaignIcon fontSize="small" />,
      protected: false,
      accent: "#047857",
    },
    {
      label: "Pre-Board Exams",
      subtitle: "Register online & submit fee receipt",
      image: Exams,
      path: "/pre_board",
      icon: <AssignmentIcon fontSize="small" />,
      protected: true,
      accent: "#059669",
    },
    {
      label: "Results",
      subtitle: "View & print your official marksheet",
      image: Results,
      path: "/results",
      icon: <EmojiEventsIcon fontSize="small" />,
      protected: false,
      accent: "#0F766E",
    },
  ];

  const handleItemClick = (item) => {
    if (item.protected && !user) {
      navigate("/signin");
      return;
    }
    navigate(item.path);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 7 }}>
      <Box textAlign="center" mb={4.5}>
        <Chip
          label="Student & Community Portal"
          sx={{
            bgcolor: "#D1FAE5",
            color: "#064E3B",
            fontWeight: 700,
            mb: 1.5,
          }}
        />
        <Typography variant="h4" sx={{ color: "#064E3B", fontWeight: 800 }}>
          Quick Access Services
        </Typography>
        <Typography variant="body1" sx={{ color: "#3F6254", mt: 0.8 }}>
          Everything you need for IYEF programs, pre-board registrations, and results
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {items.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.label}>
            <Paper
              onClick={() => handleItemClick(item)}
              elevation={0}
              sx={{
                cursor: "pointer",
                height: "100%",
                borderRadius: 3,
                overflow: "hidden",
                border: "1px solid #D1FAE5",
                bgcolor: "#FFFFFF",
                display: "flex",
                flexDirection: "column",
                transition: "all 0.28s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 18px 36px rgba(6, 78, 59, 0.14)",
                  borderColor: "#10B981",
                },
              }}
            >
              <Box
                sx={{
                  height: 170,
                  bgcolor: "#ECFDF5",
                  backgroundImage: `url(${item.image})`,
                  backgroundSize: "contain",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  borderBottom: "1px solid #D1FAE5",
                  p: 2,
                }}
              />
              <Box sx={{ p: 2.5, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: item.accent, mb: 1 }}>
                  {item.icon}
                  <Typography variant="h6" fontWeight={800} color="#0F291E">
                    {item.label}
                  </Typography>
                </Box>
                <Typography variant="body2" color="#3F6254" sx={{ mb: 2, flexGrow: 1 }}>
                  {item.subtitle}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.6,
                    color: item.accent,
                    fontWeight: 700,
                    fontSize: "0.86rem",
                  }}
                >
                  <span>{item.protected && !user ? "Sign in to access" : "Open"}</span>
                  <ArrowForwardIcon fontSize="small" />
                </Box>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
