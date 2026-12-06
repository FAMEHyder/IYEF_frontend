import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#059669",
      dark: "#064E3B",
      light: "#34D399",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#0F766E",
      dark: "#115E59",
      light: "#5EEAD4",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#F4FAF7",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0F291E",
      secondary: "#3F6254",
    },
    success: {
      main: "#10B981",
    },
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontFamily: '"Playfair Display", serif', fontWeight: 800 },
    h2: { fontFamily: '"Playfair Display", serif', fontWeight: 700 },
    h3: { fontFamily: '"Playfair Display", serif', fontWeight: 700 },
    h4: { fontWeight: 800 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 14,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          paddingInline: 20,
          paddingBlock: 10,
          boxShadow: "none",
          "&:hover": {
            boxShadow: "0 6px 18px rgba(5, 150, 105, 0.22)",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },
  },
});

export default theme;
