import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid,
  CircularProgress,
  Button,
  Container,
  Chip,
  Alert,
  Divider,
} from "@mui/material";
import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE } from "../authContext/auth";
import logo from "../image/navbarLogo.png";

const getGrade = (pct) => {
  if (pct >= 80) return "A+";
  if (pct >= 70) return "A";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  if (pct >= 40) return "D";
  return "F";
};

const Marksheet = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { RollNo, ExaminationYear } = location.state || {};

  const [marksheetData, setMarksheetData] = useState(null);
  const [studentData, setStudentData] = useState(null);
  const [registrationData, setRegistrationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchResult = async () => {
      if (!RollNo || !ExaminationYear) {
        setErrorMsg("Please enter your Roll Number and Examination Year first.");
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`${API_BASE}/user/lookup-result`, {
          params: { rollno: RollNo, examinationYear: ExaminationYear },
        });
        setMarksheetData(res.data.marksheet);
        setStudentData(res.data.student);
        setRegistrationData(res.data.registration);
      } catch (err) {
        setErrorMsg(
          err.response?.data?.message ||
            "No marksheet found for the provided Roll Number and Examination Year."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [RollNo, ExaminationYear]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="65vh">
        <CircularProgress color="primary" />
      </Box>
    );
  }

  if (errorMsg || !marksheetData) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Paper elevation={0} sx={{ p: 4, textAlign: "center", borderRadius: 3.5, border: "1px solid #DCE7E0" }}>
          <Alert severity="warning" sx={{ mb: 3, textAlign: "left" }}>
            {errorMsg}
          </Alert>
          <Button variant="contained" startIcon={<ArrowBackIcon />} onClick={() => navigate("/results")}>
            Try Another Roll No
          </Button>
        </Paper>
      </Container>
    );
  }

  const subjects = [
    { id: 1, name: marksheetData.Subject1 || "English", maxMarks: 75, obtainedMarks: Number(marksheetData.english ?? 0) },
    { id: 2, name: marksheetData.Subject2 || "Subject 2", maxMarks: 75, obtainedMarks: Number(marksheetData.mathScience ?? marksheetData.urdu ?? 0) },
    { id: 3, name: marksheetData.Subject3 || "Subject 3", maxMarks: 75, obtainedMarks: Number(marksheetData.physics ?? marksheetData.pakStd ?? 0) },
    { id: 4, name: marksheetData.Subject4 || "Subject 4", maxMarks: 75, obtainedMarks: Number(marksheetData.chemistry ?? marksheetData.generalScience ?? 0) },
    { id: 5, name: marksheetData.Subject5 || "Subject 5", maxMarks: 75, obtainedMarks: Number(marksheetData.biology ?? marksheetData.mathArts ?? 0) },
  ];

  const totalMarks = subjects.reduce((acc, s) => acc + s.maxMarks, 0);
  const totalObtained = subjects.reduce((acc, s) => acc + s.obtainedMarks, 0);
  const percentage = totalMarks > 0 ? ((totalObtained / totalMarks) * 100).toFixed(2) : "0.00";
  const grade = getGrade(Number(percentage));
  const passed = Number(percentage) >= 40;

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Box className="no-print" sx={{ display: "flex", justifyContent: "space-between", mb: 2.5 }}>
        <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate("/results")}>
          Back to Search
        </Button>
        <Button variant="contained" startIcon={<PrintOutlinedIcon />} onClick={() => window.print()}>
          Print / Save PDF
        </Button>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 5 },
          borderRadius: 2.5,
          border: "2px solid #081C15",
          outline: "1px solid #C6DDD0",
          outlineOffset: "-8px",
          bgcolor: "#FFFFFF",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2, mb: 2, textAlign: "center" }}>
          <Box
            component="img"
            src={logo}
            alt="IYEF"
            sx={{ width: 60, height: 60, borderRadius: "50%", border: "1.5px solid #1B4332", objectFit: "cover" }}
          />
          <Box>
            <Typography variant="h5" fontWeight={800} color="#081C15" letterSpacing="0.02em">
              IQRA YOUTH EDUCATIONAL FOUNDATION
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#2D6A4F", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" }}
            >
              Pre-Board Examination Result Card — {marksheetData.examinationYear}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ borderColor: "#DCE7E0", my: 2.5 }} />

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="#4A6358">
              Student Name:{" "}
              <strong style={{ color: "#081C15" }}>{registrationData?.fullName || studentData?.fullName || "Student"}</strong>
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="#4A6358">
              Roll Number:{" "}
              <strong style={{ color: "#1B4332", fontFamily: '"JetBrains Mono", monospace' }}>{marksheetData.rollno}</strong>
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="#4A6358">
              Class: <strong style={{ color: "#081C15" }}>{registrationData?.Class || studentData?.Class || "N/A"}</strong>
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="#4A6358">
              Institution: <strong style={{ color: "#081C15" }}>{registrationData?.institution || "IYEF Affiliated"}</strong>
            </Typography>
          </Grid>
        </Grid>

        <TableContainer component={Paper} elevation={0} sx={{ border: "1px solid #DCE7E0", borderRadius: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#081C15" }}>
                <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>S.No.</TableCell>
                <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>Subject</TableCell>
                <TableCell align="center" sx={{ color: "#FFFFFF", fontWeight: 700 }}>
                  Maximum
                </TableCell>
                <TableCell align="center" sx={{ color: "#FFFFFF", fontWeight: 700 }}>
                  Obtained
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {subjects.map((subject) => (
                <TableRow key={subject.id} sx={{ "&:nth-of-type(even)": { bgcolor: "#FAFCFB" } }}>
                  <TableCell sx={{ fontFamily: '"JetBrains Mono", monospace' }}>{subject.id}</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{subject.name}</TableCell>
                  <TableCell align="center" sx={{ fontFamily: '"JetBrains Mono", monospace' }}>
                    {subject.maxMarks}
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, color: "#1B4332" }}>
                    {subject.obtainedMarks}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow sx={{ bgcolor: "#EDF6F0" }}>
                <TableCell colSpan={2} sx={{ fontWeight: 800, color: "#081C15" }}>
                  Grand Total
                </TableCell>
                <TableCell align="center" sx={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: "#081C15" }}>
                  {totalMarks}
                </TableCell>
                <TableCell align="center" sx={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: "#081C15" }}>
                  {totalObtained}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        <Grid container spacing={2} sx={{ mt: 3, alignItems: "center" }}>
          <Grid item xs={6} sm={4}>
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: "#FAFCFB", border: "1px solid #DCE7E0", textAlign: "center" }}>
              <Typography variant="caption" color="#4A6358">
                Percentage
              </Typography>
              <Typography sx={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: "1.2rem", color: "#081C15" }}>
                {percentage}%
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6} sm={4}>
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: "#FAFCFB", border: "1px solid #DCE7E0", textAlign: "center" }}>
              <Typography variant="caption" color="#4A6358">
                Grade
              </Typography>
              <Typography sx={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: "1.2rem", color: "#081C15" }}>
                {grade}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={4} sx={{ textAlign: "center" }}>
            <Chip
              label={passed ? "STATUS: PASSED" : "STATUS: NEEDS IMPROVEMENT"}
              sx={{
                bgcolor: passed ? "#D8F3DC" : "#FEE2E2",
                color: passed ? "#081C15" : "#7F1D1D",
                border: passed ? "1px solid #74C69D" : "1px solid #FCA5A5",
                fontWeight: 800,
                px: 1.5,
                py: 2.2,
              }}
            />
          </Grid>
        </Grid>

        <Typography variant="caption" display="block" align="center" color="#4A6358" sx={{ mt: 4 }}>
          Official Computer-Generated Pre-Board Marksheet • Iqra Youth Educational Foundation (Roundu, Skardu)
        </Typography>
      </Paper>
    </Container>
  );
};

export default Marksheet;
