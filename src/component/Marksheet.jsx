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
import PrintIcon from "@mui/icons-material/Print";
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
        <Paper
          elevation={0}
          sx={{
            p: 4,
            textAlign: "center",
            borderRadius: 4,
            border: "1px solid #A7F3D0",
          }}
        >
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
    {
      id: 1,
      name: marksheetData.Subject1 || "English",
      maxMarks: 75,
      obtainedMarks: Number(marksheetData.english ?? 0),
    },
    {
      id: 2,
      name: marksheetData.Subject2 || "Subject 2",
      maxMarks: 75,
      obtainedMarks: Number(marksheetData.mathScience ?? marksheetData.urdu ?? 0),
    },
    {
      id: 3,
      name: marksheetData.Subject3 || "Subject 3",
      maxMarks: 75,
      obtainedMarks: Number(marksheetData.physics ?? marksheetData.pakStd ?? 0),
    },
    {
      id: 4,
      name: marksheetData.Subject4 || "Subject 4",
      maxMarks: 75,
      obtainedMarks: Number(marksheetData.chemistry ?? marksheetData.generalScience ?? 0),
    },
    {
      id: 5,
      name: marksheetData.Subject5 || "Subject 5",
      maxMarks: 75,
      obtainedMarks: Number(marksheetData.biology ?? marksheetData.mathArts ?? 0),
    },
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
        <Button
          variant="contained"
          startIcon={<PrintIcon />}
          onClick={() => window.print()}
          sx={{ background: "linear-gradient(90deg, #064E3B 0%, #059669 100%)" }}
        >
          Print / Save PDF
        </Button>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 5 },
          borderRadius: 3,
          border: "3px solid #064E3B",
          boxShadow: "0 18px 40px rgba(6, 78, 59, 0.12)",
          bgcolor: "#FFFFFF",
        }}
      >
        {/* Header */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2, mb: 2, textAlign: "center" }}>
          <Box
            component="img"
            src={logo}
            alt="IYEF"
            sx={{ width: 64, height: 64, borderRadius: "50%", border: "2px solid #059669", objectFit: "cover" }}
          />
          <Box>
            <Typography variant="h5" fontWeight={800} color="#064E3B">
              IQRA YOUTH EDUCATIONAL FOUNDATION
            </Typography>
            <Typography variant="subtitle2" color="#047857" fontWeight={700} letterSpacing={1}>
              PRE-BOARD EXAMINATION RESULT CARD — {marksheetData.examinationYear}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ borderColor: "#A7F3D0", my: 2.5 }} />

        {/* Student Info */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="#3F6254">
              Student Name: <strong style={{ color: "#0F291E" }}>{registrationData?.fullName || studentData?.fullName || "Student"}</strong>
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="#3F6254">
              Roll Number: <strong style={{ color: "#064E3B" }}>{marksheetData.rollno}</strong>
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="#3F6254">
              Class: <strong style={{ color: "#0F291E" }}>{registrationData?.Class || studentData?.Class || "N/A"}</strong>
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="#3F6254">
              Institution: <strong style={{ color: "#0F291E" }}>{registrationData?.institution || "IYEF Affiliated"}</strong>
            </Typography>
          </Grid>
        </Grid>

        {/* Marks Table */}
        <TableContainer component={Paper} elevation={0} sx={{ border: "1px solid #A7F3D0", borderRadius: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#064E3B" }}>
                <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>S.No.</TableCell>
                <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>Subject</TableCell>
                <TableCell align="center" sx={{ color: "#FFFFFF", fontWeight: 700 }}>
                  Maximum Marks
                </TableCell>
                <TableCell align="center" sx={{ color: "#FFFFFF", fontWeight: 700 }}>
                  Obtained Marks
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {subjects.map((subject) => (
                <TableRow key={subject.id} sx={{ "&:nth-of-type(even)": { bgcolor: "#F4FAF7" } }}>
                  <TableCell>{subject.id}</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{subject.name}</TableCell>
                  <TableCell align="center">{subject.maxMarks}</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700, color: "#064E3B" }}>
                    {subject.obtainedMarks}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow sx={{ bgcolor: "#ECFDF5" }}>
                <TableCell colSpan={2} sx={{ fontWeight: 800, color: "#064E3B" }}>
                  Grand Total
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: 800, color: "#064E3B" }}>
                  {totalMarks}
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: 800, color: "#064E3B" }}>
                  {totalObtained}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        {/* Summary Footer */}
        <Grid container spacing={2} sx={{ mt: 3, alignItems: "center" }}>
          <Grid item xs={6} sm={4}>
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: "#F4FAF7", border: "1px solid #D1FAE5", textAlign: "center" }}>
              <Typography variant="caption" color="#3F6254">
                Percentage
              </Typography>
              <Typography variant="h6" fontWeight={800} color="#064E3B">
                {percentage}%
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6} sm={4}>
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: "#F4FAF7", border: "1px solid #D1FAE5", textAlign: "center" }}>
              <Typography variant="caption" color="#3F6254">
                Grade
              </Typography>
              <Typography variant="h6" fontWeight={800} color="#064E3B">
                {grade}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box sx={{ textAlign: "center" }}>
              <Chip
                label={passed ? "STATUS: PASSED" : "STATUS: NEEDS IMPROVEMENT"}
                sx={{
                  bgcolor: passed ? "#10B981" : "#FCA5A5",
                  color: passed ? "#042F24" : "#7F1D1D",
                  fontWeight: 800,
                  px: 1.5,
                  py: 2.2,
                }}
              />
            </Box>
          </Grid>
        </Grid>

        <Typography variant="caption" display="block" align="center" color="#3F6254" sx={{ mt: 4 }}>
          Official Computer-Generated Pre-Board Marksheet • Iqra Youth Educational Foundation (Roundu, Skardu)
        </Typography>
      </Paper>
    </Container>
  );
};

export default Marksheet;
