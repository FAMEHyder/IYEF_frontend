import { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  Chip,
  TextField,
  InputAdornment,
} from "@mui/material";
import CampaignIcon from "@mui/icons-material/Campaign";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import SearchIcon from "@mui/icons-material/Search";
import { API_BASE } from "../authContext/auth";

const NoticeBoard = () => {
  const [notices, setNotices] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await axios.get(`${API_BASE}/notice/GetFromBoard`);
        setNotices(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setError("Failed to load notices. Please make sure the server is running.");
      } finally {
        setLoading(false);
      }
    };
    fetchNotices();
  }, []);

  const filtered = notices.filter(
    (n) =>
      n.title?.toLowerCase().includes(search.toLowerCase()) ||
      n.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Box textAlign="center" mb={4}>
        <Chip
          icon={<CampaignIcon sx={{ color: "#064E3B !important" }} />}
          label="Official Announcements"
          sx={{ bgcolor: "#D1FAE5", color: "#064E3B", fontWeight: 700, mb: 1.5 }}
        />
        <Typography variant="h4" fontWeight={800} color="#064E3B">
          IYEF Notice Board
        </Typography>
        <Typography variant="body1" color="#3F6254" mt={0.6}>
          Stay updated with exam schedules, scholarship deadlines, and community events
        </Typography>

        <Box sx={{ maxWidth: 420, mx: "auto", mt: 3 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search notices..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#059669" }} />
                </InputAdornment>
              ),
              sx: { bgcolor: "#FFFFFF", borderRadius: 3 },
            }}
          />
        </Box>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" py={8}>
          <CircularProgress color="primary" />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ maxWidth: 600, mx: "auto" }}>
          {error}
        </Alert>
      ) : filtered.length === 0 ? (
        <Box textAlign="center" py={6}>
          <Typography variant="h6" color="#3F6254">
            No notices found.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filtered.map((notice) => (
            <Grid item xs={12} sm={6} md={4} key={notice._id || notice.id}>
              <Card
                elevation={0}
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid #A7F3D0",
                  borderTop: "4px solid #059669",
                  transition: "0.25s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 14px 30px rgba(6, 78, 59, 0.12)",
                  },
                }}
              >
                <CardContent sx={{ p: 3, display: "flex", flexDirection: "column", height: "100%" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mb: 1.5 }}>
                    <CalendarTodayIcon sx={{ fontSize: 15, color: "#059669" }} />
                    <Typography variant="caption" fontWeight={700} color="#047857">
                      {new Date(notice.date).toLocaleDateString("en-PK", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </Typography>
                  </Box>
                  <Typography variant="h6" fontWeight={800} color="#064E3B" gutterBottom>
                    {notice.title}
                  </Typography>
                  <Typography variant="body2" color="#3F6254" sx={{ lineHeight: 1.65, flexGrow: 1 }}>
                    {notice.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default NoticeBoard;
