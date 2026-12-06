import { useState } from "react";
import { TextField, Button, Box, Typography, Container, Paper, Alert } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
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
    <Box sx={{ minHeight: "76vh", display: "flex", alignItems: "center", py: 6 }}>
      <Container maxWidth="xs">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3.5, sm: 4 },
            borderRadius: 3.5,
            border: "1px solid #DCE7E0",
            bgcolor: "#FFFFFF",
            boxShadow: "0 20px 45px rgba(8, 28, 21, 0.06)",
          }}
        >
          <Box mb={3}>
            <Typography
              variant="caption"
              sx={{ color: "#2D6A4F", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", display: "block", mb: 0.8 }}
            >
              Examination Records
            </Typography>
            <Typography variant="h4" fontWeight={800} color="#081C15">
              Result Lookup
            </Typography>
            <Typography variant="body2" color="#4A6358" mt={0.5}>
              Enter your Roll Number and Examination Year to view your official marksheet.
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 2.5, bgcolor: "#EDF6F0", color: "#081C15", border: "1px solid #C6DDD0" }}>
            Results are published by the IYEF Examination Controller.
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
            <Button type="submit" variant="contained" size="large" fullWidth startIcon={<SearchIcon />} sx={{ py: 1.35 }}>
              View Marksheet
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default RollNoForm;
