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
  TextField,
  InputAdornment,
} from "@mui/material";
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
    <Container maxWidth="xl" sx={{ py: { xs: 5, md: 7 } }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 3,
          mb: 5,
          pb: 3,
          borderBottom: "1px solid #DCE7E0",
        }}
      >
        <Box>
          <Typography
            variant="caption"
            sx={{ color: "#2D6A4F", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", display: "block", mb: 1 }}
          >
            Official Circulars
          </Typography>
          <Typography variant="h3" sx={{ color: "#081C15", fontSize: { xs: "2rem", md: "2.8rem" } }}>
            Notice Board
          </Typography>
        </Box>

        <TextField
          size="small"
          placeholder="Search notices..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ minWidth: { xs: "100%", sm: 300 } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#40916C" }} fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" py={8}>
          <CircularProgress color="primary" />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ maxWidth: 600 }}>
          {error}
        </Alert>
      ) : filtered.length === 0 ? (
        <Box py={8} textAlign="center">
          <Typography variant="h6" color="#4A6358">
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
                  border: "1px solid #DCE7E0",
                  bgcolor: "#FFFFFF",
                  transition: "all 0.22s ease",
                  "&:hover": {
                    borderColor: "#1B4332",
                    transform: "translateY(-3px)",
                  },
                }}
              >
                <CardContent sx={{ p: 3, display: "flex", flexDirection: "column", height: "100%" }}>
                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontWeight: 600,
                      color: "#2D6A4F",
                      bgcolor: "#EDF6F0",
                      border: "1px solid #D3E0D8",
                      px: 1.2,
                      py: 0.4,
                      borderRadius: 1.5,
                      alignSelf: "flex-start",
                      mb: 2,
                    }}
                  >
                    {new Date(notice.date).toLocaleDateString("en-PK", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </Typography>
                  <Typography variant="h6" fontWeight={700} color="#081C15" gutterBottom>
                    {notice.title}
                  </Typography>
                  <Typography variant="body2" color="#4A6358" sx={{ lineHeight: 1.7, flexGrow: 1 }}>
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
