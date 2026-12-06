import { useState } from "react";
import {
  Typography,
  Container,
  Box,
  TextField,
  Button,
  Grid,
  Paper,
  Alert,
  CircularProgress,
  Divider,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { API_BASE } from "../authContext/auth";

const ContactUs = () => {
  const [sending, setSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      message: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email address").required("Email is required"),
      message: Yup.string().required("Message is required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      setSending(true);
      setStatusMsg({ type: "", text: "" });
      try {
        await axios.post(`${API_BASE}/contact/send`, values);
        setStatusMsg({ type: "success", text: "Message sent successfully. Our team will respond shortly." });
        resetForm();
      } catch (err) {
        setStatusMsg({
          type: "error",
          text: err.response?.data?.message || "Failed to send message. Please try again.",
        });
      } finally {
        setSending(false);
      }
    },
  });

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
      <Grid container spacing={5} alignItems="stretch">
        <Grid item xs={12} md={5}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3.5, md: 4.5 },
              height: "100%",
              borderRadius: 3.5,
              bgcolor: "#081C15",
              color: "#EDF6F0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Typography
                variant="caption"
                sx={{ color: "#74C69D", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", display: "block", mb: 1 }}
              >
                Reach Out
              </Typography>
              <Typography variant="h3" sx={{ color: "#FFFFFF", fontSize: { xs: "2rem", md: "2.5rem" }, mb: 2 }}>
                Contact IYEF
              </Typography>
              <Typography variant="body2" sx={{ color: "rgba(216, 243, 220, 0.78)", lineHeight: 1.75, mb: 4 }}>
                Questions regarding Pre-Board registrations, scholarships, or institutional
                collaborations? Our secretariat is available to assist you.
              </Typography>

              <Divider sx={{ borderColor: "rgba(216, 243, 220, 0.14)", mb: 3 }} />

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                <Box sx={{ display: "flex", gap: 1.6, alignItems: "flex-start" }}>
                  <EmailOutlinedIcon sx={{ color: "#74C69D", mt: 0.2 }} fontSize="small" />
                  <Box>
                    <Typography variant="caption" color="#74C69D" fontWeight={700}>
                      EMAIL
                    </Typography>
                    <Typography variant="body2">iyefofficial@gmail.com</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: "flex", gap: 1.6, alignItems: "flex-start" }}>
                  <PhoneOutlinedIcon sx={{ color: "#74C69D", mt: 0.2 }} fontSize="small" />
                  <Box>
                    <Typography variant="caption" color="#74C69D" fontWeight={700}>
                      PHONE
                    </Typography>
                    <Typography variant="body2">+92 344 5254658 / +92 345 0881428</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: "flex", gap: 1.6, alignItems: "flex-start" }}>
                  <LocationOnOutlinedIcon sx={{ color: "#74C69D", mt: 0.2 }} fontSize="small" />
                  <Box>
                    <Typography variant="caption" color="#74C69D" fontWeight={700}>
                      HEADQUARTERS
                    </Typography>
                    <Typography variant="body2">Roundu, Skardu, Gilgit-Baltistan</Typography>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Typography variant="caption" sx={{ color: "rgba(216, 243, 220, 0.55)", mt: 4 }}>
              Support Hours: 24/7 Digital Secretariat
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={7}>
          <Paper
            elevation={0}
            component="form"
            onSubmit={formik.handleSubmit}
            sx={{
              p: { xs: 3.5, md: 5 },
              height: "100%",
              borderRadius: 3.5,
              border: "1px solid #DCE7E0",
              bgcolor: "#FFFFFF",
            }}
          >
            <Typography variant="h5" fontWeight={800} color="#081C15" mb={0.5}>
              Send a Direct Message
            </Typography>
            <Typography variant="body2" color="#4A6358" mb={3}>
              We typically respond within one business day.
            </Typography>

            {statusMsg.text && (
              <Alert severity={statusMsg.type} sx={{ mb: 2.5, borderRadius: 2 }}>
                {statusMsg.text}
              </Alert>
            )}

            <Grid container spacing={2.2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="name"
                  name="name"
                  label="Full Name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.name && Boolean(formik.errors.name)}
                  helperText={formik.touched.name && formik.errors.name}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="email"
                  name="email"
                  label="Email Address"
                  type="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="message"
                  name="message"
                  label="Message"
                  multiline
                  rows={5}
                  value={formik.values.message}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.message && Boolean(formik.errors.message)}
                  helperText={formik.touched.message && formik.errors.message}
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  disabled={sending}
                  endIcon={!sending && <ArrowForwardIcon fontSize="small" />}
                  sx={{ py: 1.35 }}
                >
                  {sending ? <CircularProgress size={22} color="inherit" /> : "Send Message"}
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ContactUs;
