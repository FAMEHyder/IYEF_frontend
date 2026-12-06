import { useState } from "react";
import {
  Typography,
  Container,
  Box,
  TextField,
  Button,
  Grid,
  Paper,
  Chip,
  Alert,
  CircularProgress,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ScheduleIcon from "@mui/icons-material/Schedule";
import SendIcon from "@mui/icons-material/Send";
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
        setStatusMsg({ type: "success", text: "Message sent successfully! Our team will get back to you soon." });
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

  const contactCards = [
    { icon: <EmailIcon fontSize="large" />, title: "Email", lines: ["iyefofficial@gmail.com"] },
    { icon: <PhoneIcon fontSize="large" />, title: "Phone", lines: ["+92-344 5254658", "+92-345 0881428"] },
    { icon: <LocationOnIcon fontSize="large" />, title: "Address", lines: ["Roundu, Skardu, Gilgit-Baltistan"] },
    { icon: <ScheduleIcon fontSize="large" />, title: "Support", lines: ["Available 24/7"] },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Box textAlign="center" mb={4.5}>
        <Chip label="Get In Touch" sx={{ bgcolor: "#D1FAE5", color: "#064E3B", fontWeight: 700, mb: 1.5 }} />
        <Typography variant="h4" fontWeight={800} color="#064E3B">
          Contact IYEF
        </Typography>
        <Typography variant="body1" color="#3F6254" mt={0.5}>
          Have questions about Pre-Board registrations, scholarships, or membership? Reach out to us.
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {contactCards.map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.title}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                height: "100%",
                textAlign: "center",
                borderRadius: 3,
                border: "1px solid #A7F3D0",
                bgcolor: "#FFFFFF",
              }}
            >
              <Box
                sx={{
                  width: 54,
                  height: 54,
                  borderRadius: "14px",
                  bgcolor: "#ECFDF5",
                  color: "#059669",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 1.5,
                }}
              >
                {card.icon}
              </Box>
              <Typography variant="h6" fontWeight={700} color="#064E3B" gutterBottom>
                {card.title}
              </Typography>
              {card.lines.map((line) => (
                <Typography variant="body2" color="#3F6254" key={line}>
                  {line}
                </Typography>
              ))}
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Paper
        elevation={0}
        component="form"
        onSubmit={formik.handleSubmit}
        sx={{
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          border: "1px solid #A7F3D0",
          boxShadow: "0 18px 40px rgba(6, 78, 59, 0.08)",
          maxWidth: 780,
          mx: "auto",
        }}
      >
        <Typography variant="h5" fontWeight={800} color="#064E3B" gutterBottom textAlign="center">
          Send Us a Message
        </Typography>

        {statusMsg.text && (
          <Alert severity={statusMsg.type} sx={{ my: 2 }}>
            {statusMsg.text}
          </Alert>
        )}

        <Grid container spacing={2.2} sx={{ mt: 1 }}>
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
              label="Your Message"
              multiline
              rows={4}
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
              endIcon={!sending && <SendIcon />}
              sx={{
                py: 1.4,
                fontWeight: 700,
                background: "linear-gradient(90deg, #064E3B 0%, #059669 100%)",
              }}
            >
              {sending ? <CircularProgress size={22} color="inherit" /> : "Send Message"}
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ContactUs;
