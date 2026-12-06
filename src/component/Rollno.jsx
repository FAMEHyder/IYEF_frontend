import { useState } from "react";
import { TextField, Button, Box, Typography, Container, Paper, Chip, Alert } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { useNavigate } from "react-router-dom";

const RollNoForm = () => {
  const [RollNo, setRollNo] = useState("");
  const [ExaminationYear, setExaminationYear] = useState(String(new Date().getFullYear()));
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = {};
    if (!RollNo) validationErrors.RollNo = "Roll Number is required";
    if (!ExaminationYear) validationErrors.ExaminationYear = "Examination Year is required";

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    navigate("/marksheet", { state: { RollNo, ExaminationYear } });
  };

  return (
    <Box
      sx={{
        minHeight: "76vh",
        display: "flex",
        alignItems: "center",
        py: 6,
        background: "radial-gradient(circle at top, #D1FAE5 0%, #F4FAF7 60%)",
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 4,
            border: "1px solid #A7F3D0",
            boxShadow: "0 20px 45px rgba(6, 78, 59, 0.12)",
          }}
        >
          <Box textAlign="center" mb={3}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: "16px",
                background: "linear-gradient(135deg, #064E3B 0%, #10B981 100%)",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <EmojiEventsIcon fontSize="medium" />
            </Box>
            <Chip label="Pre-Board Results" size="small" sx={{ bgcolor: "#D1FAE5", color: "#064E3B", fontWeight: 700, mb: 1 }} />
            <Typography variant="h5" fontWeight={800} color="#064E3B">
              Check Your Result
            </Typography>
            <Typography variant="body2" color="#3F6254" mt={0.5}>
              Enter your Roll Number and Examination Year
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 2.5, bgcolor: "#ECFDF5", color: "#064E3B", border: "1px solid #A7F3D0" }}>
            Results are published by the IYEF Examination Controller after grading.
          </Alert>

          <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2.2 }}>
            <TextField
              fullWidth
              label="Examination Year"
              type="number"
              value={ExaminationYear}
              onChange={(e) => setExaminationYear(e.target.value)}
              error={!!errors.ExaminationYear}
              helperText={errors.ExaminationYear}
            />
            <TextField
              fullWidth
              label="Roll Number"
              type="number"
              value={RollNo}
              onChange={(e) => setRollNo(e.target.value)}
              error={!!errors.RollNo}
              helperText={errors.RollNo}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              startIcon={<SearchIcon />}
              sx={{
                py: 1.35,
                fontWeight: 700,
                background: "linear-gradient(90deg, #064E3B 0%, #059669 100%)",
              }}
            >
              View Marksheet
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default RollNoForm;
