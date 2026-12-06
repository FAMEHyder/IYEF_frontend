import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1B4332",
      dark: "#081C15",
      light: "#40916C",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#2D6A4F",
      dark: "#1B4332",
      light: "#74C69D",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#FAFCFB",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#081C15",
      secondary: "#4A6358",
    },
    divider: "#DCE7E0",
    success: {
      main: "#2D6A4F",
    },
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontFamily: '"Cormorant Garamond", Georgia, serif',
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontFamily: '"Cormorant Garamond", Georgia, serif',
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h3: {
      fontFamily: '"Cormorant Garamond", Georgia, serif',
      fontWeight: 700,
      letterSpacing: "-0.015em",
    },
    h4: {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontWeight: 800,
      letterSpacing: "-0.02em",
    },
    h5: {
      fontWeight: 700,
      letterSpacing: "-0.015em",
    },
    h6: {
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: "-0.005em",
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          paddingInline: 20,
          paddingBlock: 10,
          boxShadow: "none",
          transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
          "&:hover": {
            boxShadow: "none",
          },
        },
        containedPrimary: {
          backgroundColor: "#1B4332",
          "&:hover": {
            backgroundColor: "#081C15",
          },
        },
        outlinedPrimary: {
          borderColor: "#BFD4C7",
          color: "#1B4332",
          "&:hover": {
            borderColor: "#1B4332",
            backgroundColor: "#EDF6F0",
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
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: "#FFFFFF",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#D3E0D8",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#52B788",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#1B4332",
            borderWidth: "1.5px",
          },
        },
      },
    },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          color: "#D3E0D8",
          "&.Mui-active": { color: "#1B4332" },
          "&.Mui-completed": { color: "#40916C" },
        },
      },
    },
  },
});

export default theme;
