import { Box, Typography, Grid, Link, Container, IconButton, Divider } from "@mui/material";
import { Facebook, WhatsApp, Instagram, Email, Phone, LocationOn } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../authContext/auth";
import NL from "../image/navbarLogo.png";

const Footer = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const handleProtectedNav = (path) => {
    if (!user) {
      navigate("/signin");
      return;
    }
    navigate(path);
  };

  return (
    <Box
      component="footer"
      className="no-print"
      sx={{
        background: "linear-gradient(180deg, #064E3B 0%, #042F24 100%)",
        color: "#ECFDF5",
        pt: 6,
        pb: 3,
        mt: 8,
        borderTop: "3px solid #10B981",
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
              <Box
                component="img"
                src={NL}
                alt="IYEF"
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  border: "2px solid #34D399",
                  bgcolor: "white",
                  objectFit: "cover",
                }}
              />
              <Box>
                <Typography variant="h6" fontWeight={800} color="#FFFFFF">
                  IYEF
                </Typography>
                <Typography variant="caption" color="#A7F3D0">
                  Iqra Youth Educational Foundation
                </Typography>
              </Box>
            </Box>
            <Typography variant="body2" sx={{ color: "rgba(236, 253, 245, 0.8)", lineHeight: 1.75 }}>
              Dedicated to nurturing morally upright, educated, and capable youth in the Roundu
              region of Gilgit-Baltistan through scholarships, pre-board examinations, and moral
              training.
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={2.5}>
            <Typography variant="subtitle1" fontWeight={700} color="#34D399" gutterBottom>
              Quick Links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {[
                { label: "Home", action: () => navigate("/") },
                { label: "Our Team", action: () => navigate("/members") },
                { label: "Notice Board", action: () => navigate("/noticeboard") },
                { label: "Pre-Board Registration", action: () => handleProtectedNav("/pre_board") },
                { label: "Check Results", action: () => navigate("/results") },
                { label: "Contact Us", action: () => navigate("/contact") },
              ].map((item) => (
                <Link
                  key={item.label}
                  component="button"
                  onClick={item.action}
                  underline="hover"
                  sx={{
                    textAlign: "left",
                    color: "rgba(236, 253, 245, 0.85)",
                    fontSize: "0.88rem",
                    "&:hover": { color: "#34D399" },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" fontWeight={700} color="#34D399" gutterBottom>
              Contact Info
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2, fontSize: "0.88rem" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "rgba(236, 253, 245, 0.85)" }}>
                <Phone fontSize="small" sx={{ color: "#34D399" }} />
                <span>+92-344 5254658 / +92-346 4640837</span>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "rgba(236, 253, 245, 0.85)" }}>
                <Email fontSize="small" sx={{ color: "#34D399" }} />
                <span>iyefofficial@gmail.com</span>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "rgba(236, 253, 245, 0.85)" }}>
                <LocationOn fontSize="small" sx={{ color: "#34D399" }} />
                <span>Roundu, Skardu, Gilgit-Baltistan</span>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={2.5}>
            <Typography variant="subtitle1" fontWeight={700} color="#34D399" gutterBottom>
              Connect With Us
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(236, 253, 245, 0.75)", mb: 1.5 }}>
              Follow our official channels for announcements & exam updates.
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton
                component="a"
                href="https://www.facebook.com/profile.php?id=100083205736945"
                target="_blank"
                rel="noreferrer"
                sx={{
                  bgcolor: "rgba(16, 185, 129, 0.16)",
                  color: "#ECFDF5",
                  "&:hover": { bgcolor: "#10B981", color: "#042F24" },
                }}
              >
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton
                component="a"
                href="https://chat.whatsapp.com/Ee1j1Utvi3n2JQA24KrajX"
                target="_blank"
                rel="noreferrer"
                sx={{
                  bgcolor: "rgba(16, 185, 129, 0.16)",
                  color: "#ECFDF5",
                  "&:hover": { bgcolor: "#10B981", color: "#042F24" },
                }}
              >
                <WhatsApp fontSize="small" />
              </IconButton>
              <IconButton
                component="a"
                href="https://www.instagram.com/iyef14?igsh=YWh3cTc4YnlnamJ6"
                target="_blank"
                rel="noreferrer"
                sx={{
                  bgcolor: "rgba(16, 185, 129, 0.16)",
                  color: "#ECFDF5",
                  "&:hover": { bgcolor: "#10B981", color: "#042F24" },
                }}
              >
                <Instagram fontSize="small" />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3.5, borderColor: "rgba(52, 211, 153, 0.2)" }} />

        <Typography variant="body2" align="center" sx={{ color: "rgba(236, 253, 245, 0.68)" }}>
          © {new Date().getFullYear()} Iqra Youth Educational Foundation (IYEF). All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
