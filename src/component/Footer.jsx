import { Box, Typography, Grid, Link, Container, IconButton, Divider } from "@mui/material";
import { Facebook, WhatsApp, Instagram } from "@mui/icons-material";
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
        bgcolor: "#081C15",
        color: "#D8F3DC",
        pt: 7,
        pb: 4,
        mt: 10,
        borderTop: "1px solid #1B4332",
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={5}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
              <Box
                component="img"
                src={NL}
                alt="IYEF"
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  border: "1.5px solid #52B788",
                  bgcolor: "#FFFFFF",
                  objectFit: "cover",
                }}
              />
              <Box>
                <Typography variant="subtitle1" fontWeight={800} color="#FFFFFF">
                  IYEF
                </Typography>
                <Typography variant="caption" color="#74C69D">
                  Iqra Youth Educational Foundation
                </Typography>
              </Box>
            </Box>
            <Typography variant="body2" sx={{ color: "rgba(216, 243, 220, 0.72)", lineHeight: 1.8, maxWidth: 340 }}>
              Empowering students across Roundu, Skardu, and Gilgit-Baltistan through ethical
              guidance, standardized Pre-Board examinations, and academic scholarships.
            </Typography>
          </Grid>

          <Grid item xs={6} sm={4} md={2.5}>
            <Typography
              variant="caption"
              sx={{ color: "#74C69D", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", display: "block", mb: 2 }}
            >
              Navigation
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
              {[
                { label: "Overview", action: () => navigate("/") },
                { label: "Leadership Team", action: () => navigate("/members") },
                { label: "Notice Board", action: () => navigate("/noticeboard") },
                { label: "Pre-Board Portal", action: () => handleProtectedNav("/pre_board") },
                { label: "Exam Results", action: () => navigate("/results") },
              ].map((item) => (
                <Link
                  key={item.label}
                  component="button"
                  onClick={item.action}
                  underline="none"
                  sx={{
                    textAlign: "left",
                    color: "rgba(216, 243, 220, 0.8)",
                    fontSize: "0.86rem",
                    "&:hover": { color: "#FFFFFF" },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Box>
          </Grid>

          <Grid item xs={6} sm={4} md={3}>
            <Typography
              variant="caption"
              sx={{ color: "#74C69D", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", display: "block", mb: 2 }}
            >
              Headquarters
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.1, fontSize: "0.86rem", color: "rgba(216, 243, 220, 0.8)" }}>
              <span>Roundu, Skardu, Gilgit-Baltistan</span>
              <span>iyefofficial@gmail.com</span>
              <span>+92 344 5254658</span>
              <span>+92 346 4640837</span>
            </Box>
          </Grid>

          <Grid item xs={12} sm={4} md={2.5}>
            <Typography
              variant="caption"
              sx={{ color: "#74C69D", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", display: "block", mb: 2 }}
            >
              Community
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              {[
                { icon: <Facebook fontSize="small" />, href: "https://www.facebook.com/profile.php?id=100083205736945" },
                { icon: <WhatsApp fontSize="small" />, href: "https://chat.whatsapp.com/Ee1j1Utvi3n2JQA24KrajX" },
                { icon: <Instagram fontSize="small" />, href: "https://www.instagram.com/iyef14?igsh=YWh3cTc4YnlnamJ6" },
              ].map((social, i) => (
                <IconButton
                  key={i}
                  component="a"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  sx={{
                    border: "1px solid rgba(116, 198, 157, 0.25)",
                    color: "#D8F3DC",
                    borderRadius: 2,
                    "&:hover": { bgcolor: "#1B4332", borderColor: "#52B788", color: "#FFFFFF" },
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: "rgba(216, 243, 220, 0.12)" }} />

        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 1 }}>
          <Typography variant="caption" sx={{ color: "rgba(216, 243, 220, 0.58)" }}>
            © {new Date().getFullYear()} Iqra Youth Educational Foundation (IYEF). All rights reserved.
          </Typography>
          <Typography variant="caption" sx={{ color: "rgba(216, 243, 220, 0.58)" }}>
            Academic Excellence & Moral Integrity
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
