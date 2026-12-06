import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Snackbar,
  Alert,
  Container,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LogoutIcon from "@mui/icons-material/Logout";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import NL from "../image/navbarLogo.png";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../authContext/auth";

const navLinks = [
  { label: "Overview", path: "/" },
  { label: "Team", path: "/members" },
  { label: "Notices", path: "/noticeboard" },
  { label: "Pre-Board", path: "/pre_board", protected: true },
  { label: "Results", path: "/results" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileAnchor, setProfileAnchor] = useState(null);
  const [authToast, setAuthToast] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();

  const handleNavigate = (item) => {
    setDrawerOpen(false);
    if (item.protected && !user) {
      setAuthToast(true);
      navigate("/signin");
      return;
    }
    navigate(item.path);
  };

  const handleLogout = () => {
    setProfileAnchor(null);
    setDrawerOpen(false);
    logout();
    navigate("/");
  };

  const initials = user?.fullName
    ? user.fullName
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U";

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        className="no-print"
        sx={{
          bgcolor: "rgba(250, 252, 251, 0.88)",
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid #DCE7E0",
          color: "#081C15",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: { xs: 68, md: 76 }, justifyContent: "space-between", gap: 2 }}>
            {/* Brand */}
            <Box
              onClick={() => navigate("/")}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                cursor: "pointer",
              }}
            >
              <Box
                component="img"
                src={NL}
                alt="IYEF Logo"
                sx={{
                  height: 40,
                  width: 40,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "1.5px solid #2D6A4F",
                  bgcolor: "#FFFFFF",
                }}
              />
              <Box>
                <Typography
                  sx={{
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    color: "#081C15",
                    lineHeight: 1.05,
                    fontSize: "1.05rem",
                  }}
                >
                  IYEF
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#4A6358",
                    display: { xs: "none", sm: "block" },
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                  }}
                >
                  Iqra Youth Educational Foundation
                </Typography>
              </Box>
            </Box>

            {/* Center Navigation */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 0.5,
                bgcolor: "#F1F6F3",
                p: 0.6,
                borderRadius: "12px",
                border: "1px solid #DCE7E0",
              }}
            >
              {navLinks.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <Button
                    key={item.path}
                    onClick={() => handleNavigate(item)}
                    sx={{
                      color: active ? "#FFFFFF" : "#354F44",
                      bgcolor: active ? "#1B4332" : "transparent",
                      borderRadius: "9px",
                      px: 1.8,
                      py: 0.7,
                      fontSize: "0.85rem",
                      fontWeight: active ? 700 : 600,
                      "&:hover": {
                        bgcolor: active ? "#081C15" : "#E3EFE8",
                        color: active ? "#FFFFFF" : "#081C15",
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            {/* Right Auth Actions */}
            <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 }}>
              {user ? (
                <>
                  <Button
                    onClick={(e) => setProfileAnchor(e.currentTarget)}
                    sx={{
                      color: "#081C15",
                      bgcolor: "#EDF6F0",
                      border: "1px solid #C6DDD0",
                      borderRadius: "999px",
                      pl: 0.7,
                      pr: 1.8,
                      py: 0.5,
                      gap: 1,
                      "&:hover": { bgcolor: "#D8F3DC" },
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 28,
                        height: 28,
                        bgcolor: "#1B4332",
                        color: "#D8F3DC",
                        fontSize: "0.75rem",
                        fontWeight: 800,
                      }}
                    >
                      {initials}
                    </Avatar>
                    <Typography variant="body2" fontWeight={700} fontSize="0.84rem">
                      {user.fullName?.split(" ")[0] || user.userName}
                    </Typography>
                  </Button>
                  <Menu
                    anchorEl={profileAnchor}
                    open={Boolean(profileAnchor)}
                    onClose={() => setProfileAnchor(null)}
                    PaperProps={{
                      elevation: 0,
                      sx: {
                        mt: 1.2,
                        minWidth: 190,
                        borderRadius: 2.5,
                        border: "1px solid #DCE7E0",
                        boxShadow: "0 16px 36px rgba(8, 28, 21, 0.1)",
                      },
                    }}
                  >
                    <MenuItem
                      onClick={() => {
                        setProfileAnchor(null);
                        navigate("/profile");
                      }}
                      sx={{ fontSize: "0.88rem", fontWeight: 600 }}
                    >
                      <PersonOutlineIcon fontSize="small" sx={{ mr: 1.2, color: "#2D6A4F" }} />
                      Student Profile
                    </MenuItem>
                    <Divider />
                    <MenuItem onClick={handleLogout} sx={{ color: "#B91C1C", fontSize: "0.88rem", fontWeight: 600 }}>
                      <LogoutIcon fontSize="small" sx={{ mr: 1.2 }} />
                      Sign Out
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <>
                  <Button
                    variant="text"
                    onClick={() => navigate("/signin")}
                    sx={{ color: "#1B4332", fontWeight: 700, fontSize: "0.86rem", px: 1.5 }}
                  >
                    Sign In
                  </Button>
                  <Button
                    variant="contained"
                    endIcon={<ArrowOutwardIcon sx={{ fontSize: "16px !important" }} />}
                    onClick={() => navigate("/signup")}
                    sx={{
                      bgcolor: "#1B4332",
                      color: "#FFFFFF",
                      fontSize: "0.85rem",
                      px: 2.2,
                      py: 0.9,
                      "&:hover": { bgcolor: "#081C15" },
                    }}
                  >
                    Join IYEF
                  </Button>
                </>
              )}
            </Box>

            {/* Mobile Menu Button */}
            <IconButton
              sx={{
                display: { xs: "flex", md: "none" },
                color: "#081C15",
                border: "1px solid #DCE7E0",
                borderRadius: 2,
              }}
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon fontSize="small" />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 290,
            bgcolor: "#081C15",
            color: "#EDF6F0",
          },
        }}
      >
        <Box sx={{ p: 2.5, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography variant="subtitle1" fontWeight={800} color="#D8F3DC" letterSpacing="0.02em">
            IYEF NAVIGATION
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: "#D8F3DC" }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
        <Divider sx={{ borderColor: "rgba(216, 243, 220, 0.12)" }} />
        <List sx={{ px: 1.5, py: 2 }}>
          {navLinks.map((item) => {
            const active = location.pathname === item.path;
            return (
              <ListItemButton
                key={item.path}
                onClick={() => handleNavigate(item)}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  bgcolor: active ? "#1B4332" : "transparent",
                }}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontWeight: active ? 700 : 500, fontSize: "0.95rem" }}
                />
              </ListItemButton>
            );
          })}
          <Divider sx={{ my: 2, borderColor: "rgba(216, 243, 220, 0.12)" }} />
          {user ? (
            <>
              <ListItemButton
                onClick={() => {
                  setDrawerOpen(false);
                  navigate("/profile");
                }}
                sx={{ borderRadius: 2 }}
              >
                <PersonOutlineIcon sx={{ mr: 1.5, color: "#74C69D" }} fontSize="small" />
                <ListItemText primary="Student Profile" />
              </ListItemButton>
              <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: "#FCA5A5" }}>
                <LogoutIcon sx={{ mr: 1.5 }} fontSize="small" />
                <ListItemText primary="Sign Out" />
              </ListItemButton>
            </>
          ) : (
            <Box sx={{ px: 1, pt: 1, display: "flex", flexDirection: "column", gap: 1.2 }}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => {
                  setDrawerOpen(false);
                  navigate("/signin");
                }}
                sx={{ color: "#D8F3DC", borderColor: "rgba(216, 243, 220, 0.35)" }}
              >
                Sign In
              </Button>
              <Button
                fullWidth
                variant="contained"
                onClick={() => {
                  setDrawerOpen(false);
                  navigate("/signup");
                }}
                sx={{ bgcolor: "#52B788", color: "#081C15", fontWeight: 700 }}
              >
                Join IYEF
              </Button>
            </Box>
          )}
        </List>
      </Drawer>

      <Snackbar
        open={authToast}
        autoHideDuration={4000}
        onClose={() => setAuthToast(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="info" variant="filled" onClose={() => setAuthToast(false)}>
          Please sign in first to access Pre-Board Exam registration.
        </Alert>
      </Snackbar>
    </>
  );
};

export default Navbar;
