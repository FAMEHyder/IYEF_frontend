import { useState, useEffect } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  Box,
  Typography,
  Grid,
  MenuItem,
  Select,
  Container,
  Paper,
  Alert,
  CircularProgress,
  Chip,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuthStore, API_BASE } from "../authContext/auth";

const steps = [
  "Personal Information",
  "Educational Background",
  "Guardian Information",
  "Payment Verification",
];

const validationSchemas = [
  Yup.object().shape({
    fullName: Yup.string().required("Full Name is required"),
    fatherName: Yup.string().required("Father Name is required"),
    phoneNumber: Yup.string()
      .matches(/^[0-9]{10,15}$/, "Enter 10-15 digits")
      .required("Phone number is required"),
    cnic: Yup.string()
      .matches(/^[0-9]{13}$/, "CNIC / B-Form must be 13 digits")
      .required("CNIC/B-Form is required"),
    gender: Yup.string().required("Gender is required"),
    address: Yup.string().required("Address is required"),
  }),
  Yup.object().shape({
    Class: Yup.string().required("Class is required"),
    institution: Yup.string().required("Institution is required"),
    field: Yup.string().required("Field is required"),
  }),
  Yup.object().shape({
    guardianName: Yup.string().required("Guardian Name is required"),
    relationship: Yup.string().required("Relationship is required"),
    guardianPhoneNumber: Yup.string()
      .matches(/^[0-9]{10,15}$/, "Enter 10-15 digits")
      .required("Guardian phone number is required"),
  }),
  Yup.object().shape({
    images: Yup.mixed()
      .required("Payment screenshot is required")
      .test("fileSize", "File size too large (max 5MB)", (value) => value && value.size <= 5 * 1024 * 1024)
      .test("fileType", "Only JPEG, JPG, PNG, or WEBP allowed", (value) =>
        value && ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(value.type)
      ),
  }),
];

const initialValues = [
  { fullName: "", fatherName: "", phoneNumber: "", cnic: "", gender: "", address: "" },
  { Class: "", institution: "", field: "" },
  { guardianName: "", relationship: "", guardianPhoneNumber: "" },
  { images: null },
];

const Pre_board = () => {
  const { user, userId, initializing, fetchUserData } = useAuthStore();
  const navigate = useNavigate();

  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState(initialValues);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!initializing && !userId) {
      navigate("/signin");
    }
  }, [initializing, userId, navigate]);

  const handleNext = (values) => {
    setFormData((prev) => {
      const updated = [...prev];
      updated[activeStep] = values;
      return updated;
    });
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async (lastStepValues) => {
    setError("");
    setSubmitting(true);

    const updatedAll = [...formData];
    updatedAll[activeStep] = lastStepValues;
    const finalData = updatedAll.reduce((acc, stepData) => ({ ...acc, ...stepData }), {});

    const formDataToSubmit = new FormData();
    Object.entries(finalData).forEach(([key, value]) => {
      formDataToSubmit.append(key, value);
    });
    formDataToSubmit.append("userId", userId || user?._id);

    try {
      await axios.post(`${API_BASE}/form/createform`, formDataToSubmit, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchUserData();
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred while submitting the form.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Paper
          elevation={0}
          sx={{
            p: 5,
            textAlign: "center",
            borderRadius: 4,
            border: "1px solid #A7F3D0",
            boxShadow: "0 20px 40px rgba(6, 78, 59, 0.12)",
          }}
        >
          <CheckCircleIcon sx={{ fontSize: 64, color: "#10B981", mb: 2 }} />
          <Typography variant="h4" fontWeight={800} color="#064E3B" gutterBottom>
            Registration Submitted!
          </Typography>
          <Typography variant="body1" color="#3F6254" sx={{ mb: 3 }}>
            Your Pre-Board Examination form and payment receipt have been recorded successfully.
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
            <Button variant="contained" onClick={() => navigate("/profile")}>
              View My Profile
            </Button>
            <Button variant="outlined" onClick={() => navigate("/")}>
              Back to Home
            </Button>
          </Box>
        </Paper>
      </Container>
    );
  }

  const fields = [
    [
      { name: "fullName", label: "Full Name" },
      { name: "fatherName", label: "Father Name" },
      { name: "phoneNumber", label: "Phone Number" },
      { name: "cnic", label: "CNIC / B-Form (13 digits)" },
      { name: "gender", label: "Gender", type: "radio", options: ["Male", "Female"] },
      { name: "address", label: "Home Address" },
    ],
    [
      { name: "Class", label: "Class", type: "dropdown", options: ["9th Arts", "10th Arts", "9th Science", "10th Science"] },
      { name: "institution", label: "School / Institution Name" },
      { name: "field", label: "Field of Study", type: "radio", options: ["Science", "Arts"] },
    ],
    [
      { name: "guardianName", label: "Guardian Full Name" },
      { name: "relationship", label: "Relationship with Candidate" },
      { name: "guardianPhoneNumber", label: "Guardian Phone Number" },
    ],
    [{ name: "images", label: "Upload EasyPaisa / Bank Payment Receipt Screenshot", type: "file" }],
  ];

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          border: "1px solid #A7F3D0",
          boxShadow: "0 18px 40px rgba(6, 78, 59, 0.1)",
        }}
      >
        <Box textAlign="center" mb={4}>
          <Chip label="IYEF Pre-Board Portal" sx={{ bgcolor: "#D1FAE5", color: "#064E3B", fontWeight: 700, mb: 1.5 }} />
          <Typography variant="h4" fontWeight={800} color="#064E3B">
            Pre-Board Registration Form
          </Typography>
          <Typography variant="body2" color="#3F6254" mt={0.5}>
            Complete all 4 steps to register for the upcoming IYEF Pre-Board Examination
          </Typography>
        </Box>

        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Formik
          enableReinitialize
          initialValues={formData[activeStep]}
          validationSchema={validationSchemas[activeStep]}
          onSubmit={(values) => {
            if (activeStep === steps.length - 1) {
              handleSubmit(values);
            } else {
              handleNext(values);
            }
          }}
        >
          {({ errors, touched, setFieldValue }) => (
            <Form>
              <Grid container spacing={2.5}>
                {fields[activeStep].map((field) => (
                  <Grid
                    item
                    xs={12}
                    sm={field.type === "radio" || field.type === "dropdown" || field.type === "file" ? 12 : 6}
                    key={field.name}
                  >
                    {field.type === "radio" ? (
                      <FormControl>
                        <Typography variant="subtitle2" fontWeight={700} color="#064E3B" mb={0.5}>
                          {field.label}
                        </Typography>
                        <RadioGroup row name={field.name}>
                          {field.options.map((option) => (
                            <FormControlLabel
                              key={option}
                              value={option}
                              control={<Field as={Radio} name={field.name} color="primary" />}
                              label={option}
                            />
                          ))}
                        </RadioGroup>
                        <ErrorMessage name={field.name}>
                          {(msg) => (
                            <Typography variant="caption" color="error">
                              {msg}
                            </Typography>
                          )}
                        </ErrorMessage>
                      </FormControl>
                    ) : field.type === "file" ? (
                      <Box>
                        <Alert severity="info" sx={{ mb: 2, bgcolor: "#ECFDF5", color: "#064E3B", border: "1px solid #A7F3D0" }}>
                          Please send your exam fee via EasyPaisa (<strong>0344-5254658</strong>) and upload the
                          transaction screenshot below.
                        </Alert>
                        <Box
                          component="label"
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            p: 4,
                            border: "2px dashed #10B981",
                            borderRadius: 3,
                            bgcolor: "#F4FAF7",
                            cursor: "pointer",
                            "&:hover": { bgcolor: "#ECFDF5" },
                          }}
                        >
                          <CloudUploadIcon sx={{ fontSize: 42, color: "#059669", mb: 1 }} />
                          <Typography variant="subtitle1" fontWeight={700} color="#064E3B">
                            {field.label}
                          </Typography>
                          <Typography variant="caption" color="#3F6254">
                            PNG, JPG, JPEG, or WEBP (Max 5MB)
                          </Typography>
                          <input
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.currentTarget.files?.[0];
                              setFieldValue(field.name, file || null);
                              if (file) {
                                setPreviewUrl(URL.createObjectURL(file));
                              }
                            }}
                          />
                        </Box>
                        {previewUrl && (
                          <Box mt={2} textAlign="center">
                            <Box
                              component="img"
                              src={previewUrl}
                              alt="Receipt preview"
                              sx={{ maxHeight: 220, borderRadius: 2, border: "2px solid #A7F3D0" }}
                            />
                          </Box>
                        )}
                        {errors[field.name] && touched[field.name] && (
                          <Typography variant="caption" color="error" display="block" mt={1}>
                            {errors[field.name]}
                          </Typography>
                        )}
                      </Box>
                    ) : field.type === "dropdown" ? (
                      <FormControl fullWidth>
                        <Typography variant="subtitle2" fontWeight={700} color="#064E3B" mb={0.5}>
                          {field.label}
                        </Typography>
                        <Field as={Select} name={field.name} displayEmpty error={touched[field.name] && !!errors[field.name]}>
                          <MenuItem value="" disabled>
                            Select {field.label}
                          </MenuItem>
                          {field.options.map((option) => (
                            <MenuItem key={option} value={option}>
                              {option}
                            </MenuItem>
                          ))}
                        </Field>
                        <ErrorMessage name={field.name}>
                          {(msg) => (
                            <Typography variant="caption" color="error">
                              {msg}
                            </Typography>
                          )}
                        </ErrorMessage>
                      </FormControl>
                    ) : (
                      <Field
                        as={TextField}
                        name={field.name}
                        label={field.label}
                        fullWidth
                        error={touched[field.name] && !!errors[field.name]}
                        helperText={touched[field.name] && errors[field.name]}
                      />
                    )}
                  </Grid>
                ))}
              </Grid>

              <Box mt={4} display="flex" justifyContent="space-between">
                <Button variant="outlined" disabled={activeStep === 0 || submitting} onClick={handleBack}>
                  Back
                </Button>
                <Button
                  variant="contained"
                  type="submit"
                  disabled={submitting}
                  sx={{ background: "linear-gradient(90deg, #064E3B 0%, #059669 100%)", px: 4 }}
                >
                  {submitting ? (
                    <CircularProgress size={22} color="inherit" />
                  ) : activeStep === steps.length - 1 ? (
                    "Submit Registration"
                  ) : (
                    "Next Step"
                  )}
                </Button>
              </Box>
            </Form>
          )}
        </Formik>
      </Paper>
    </Container>
  );
};

export default Pre_board;
