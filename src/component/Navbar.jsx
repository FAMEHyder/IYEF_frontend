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
import LoginIcon from "@mui/icons-material/Login";
import NL from "../image/navbarLogo.png";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../authContext/auth";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Our Team", path: "/members" },
  { label: "Notice Board", path: "/noticeboard" },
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
          background: "linear-gradient(90deg, #042F24 0%, #064E3B 55%, #047857 100%)",
          borderBottom: "1px solid rgba(52, 211, 153, 0.25)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: { xs: 68, md: 78 }, justifyContent: "space-between" }}>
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
                  height: { xs: 44, md: 52 },
                  width: { xs: 44, md: 52 },
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid #34D399",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.28)",
                  bgcolor: "white",
                }}
              />
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 800,
                    letterSpacing: 0.6,
                    color: "#FFFFFF",
                    lineHeight: 1.1,
                    fontSize: { xs: "1rem", md: "1.15rem" },
                  }}
                >
                  IYEF
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#A7F3D0",
                    display: { xs: "none", sm: "block" },
                    fontSize: "0.72rem",
                    letterSpacing: 0.4,
                  }}
                >
                  Iqra Youth Educational Foundation
                </Typography>
              </Box>
            </Box>

            {/* Desktop Nav */}
            <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.5 }}>
              {navLinks.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <Button
                    key={item.path}
                    onClick={() => handleNavigate(item)}
                    sx={{
                      color: active ? "#ECFDF5" : "rgba(236, 253, 245, 0.82)",
                      bgcolor: active ? "rgba(16, 185, 129, 0.25)" : "transparent",
                      borderBottom: active ? "2px solid #34D399" : "2px solid transparent",
                      borderRadius: "8px 8px 0 0",
                      px: 1.8,
                      py: 1,
                      fontSize: "0.9rem",
                      "&:hover": {
                        bgcolor: "rgba(16, 185, 129, 0.16)",
                        color: "#FFFFFF",
                        boxShadow: "none",
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            {/* Auth Actions */}
            <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1.5 }}>
              {user ? (
                <>
                  <Button
                    onClick={(e) => setProfileAnchor(e.currentTarget)}
                    sx={{
                      color: "#FFFFFF",
                      bgcolor: "rgba(255,255,255,0.1)",
                      border: "1px solid rgba(52, 211, 153, 0.4)",
                      borderRadius: 999,
                      pl: 0.8,
                      pr: 2,
                      py: 0.5,
                      gap: 1,
                      "&:hover": {
                        bgcolor: "rgba(16, 185, 129, 0.25)",
                      },
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 30,
                        height: 30,
                        bgcolor: "#10B981",
                        color: "#042F24",
                        fontSize: "0.8rem",
                        fontWeight: 800,
                      }}
                    >
                      {initials}
                    </Avatar>
                    <Typography variant="body2" fontWeight={600}>
                      {user.fullName?.split(" ")[0] || user.userName}
                    </Typography>
                  </Button>
                  <Menu
                    anchorEl={profileAnchor}
                    open={Boolean(profileAnchor)}
                    onClose={() => setProfileAnchor(null)}
                    PaperProps={{
                      sx: {
                        mt: 1.2,
                        minWidth: 190,
                        borderRadius: 2,
                        border: "1px solid #D1FAE5",
                        boxShadow: "0 12px 30px rgba(6, 78, 59, 0.15)",
                      },
                    }}
                  >
                    <MenuItem
                      onClick={() => {
                        setProfileAnchor(null);
                        navigate("/profile");
                      }}
                    >
                      <PersonOutlineIcon fontSize="small" sx={{ mr: 1.2, color: "#059669" }} />
                      My Profile
                    </MenuItem>
                    <Divider />
                    <MenuItem onClick={handleLogout} sx={{ color: "#DC2626" }}>
                      <LogoutIcon fontSize="small" sx={{ mr: 1.2 }} />
                      Sign Out
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <>
                  <Button
                    variant="text"
                    startIcon={<LoginIcon />}
                    onClick={() => navigate("/signin")}
                    sx={{
                      color: "#ECFDF5",
                      "&:hover": { bgcolor: "rgba(255,255,255,0.1)", boxShadow: "none" },
                    }}
                  >
                    Sign In
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => navigate("/signup")}
                    sx={{
                      bgcolor: "#10B981",
                      color: "#042F24",
                      fontWeight: 700,
                      "&:hover": { bgcolor: "#34D399" },
                    }}
                  >
                    Join IYEF
                  </Button>
                </>
              )}
            </Box>

            {/* Mobile Hamburger */}
            <IconButton
              sx={{ display: { xs: "flex", md: "none" }, color: "#ECFDF5" }}
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon />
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
            width: 280,
            background: "linear-gradient(180deg, #042F24 0%, #064E3B 100%)",
            color: "#ECFDF5",
          },
        }}
      >
        <Box sx={{ p: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography variant="h6" fontWeight={800} color="#34D399">
            IYEF Menu
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: "#ECFDF5" }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider sx={{ borderColor: "rgba(52, 211, 153, 0.2)" }} />
        <List sx={{ px: 1, py: 1.5 }}>
          {navLinks.map((item) => {
            const active = location.pathname === item.path;
            return (
              <ListItemButton
                key={item.path}
                onClick={() => handleNavigate(item)}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  bgcolor: active ? "rgba(16, 185, 129, 0.25)" : "transparent",
                }}
              >
                <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: active ? 700 : 500 }} />
              </ListItemButton>
            );
          })}
          <Divider sx={{ my: 1.5, borderColor: "rgba(52, 211, 153, 0.2)" }} />
          {user ? (
            <>
              <ListItemButton
                onClick={() => {
                  setDrawerOpen(false);
                  navigate("/profile");
                }}
                sx={{ borderRadius: 2 }}
              >
                <PersonOutlineIcon sx={{ mr: 1.5, color: "#34D399" }} />
                <ListItemText primary="My Profile" />
              </ListItemButton>
              <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: "#FCA5A5" }}>
                <LogoutIcon sx={{ mr: 1.5 }} />
                <ListItemText primary="Sign Out" />
              </ListItemButton>
            </>
          ) : (
            <Box sx={{ px: 1.5, pt: 1, display: "flex", flexDirection: "column", gap: 1 }}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => {
                  setDrawerOpen(false);
                  navigate("/signin");
                }}
                sx={{ color: "#ECFDF5", borderColor: "#34D399" }}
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
                sx={{ bgcolor: "#10B981", color: "#042F24", fontWeight: 700 }}
              >
                Sign Up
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
