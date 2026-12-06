import { Box, Button, Chip, Container, Grid, Paper, Typography } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import VerifiedIcon from "@mui/icons-material/Verified";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../authContext/auth";
import logo from "../image/navbarLogo.png";
import bg from "../image/photo.png";
import Section from "./Section.jsx";

const missionCards = [
  {
    title: "Our Mission",
    gradient: "linear-gradient(145deg, #064E3B 0%, #047857 100%)",
    content:
      "Our mission is to nurture a generation of morally upright, educated, and capable individuals who contribute positively to society. We promote ethical and spiritual values through the teachings of the Quran and the lives of the Holy Prophet (PBUH) and Ahlul Bayt, while supporting talented and underprivileged students with scholarships, workshops, and quality education.",
  },
  {
    title: "Constitution (Part I)",
    gradient: "linear-gradient(145deg, #047857 0%, #059669 100%)",
    content:
      "1. The organization will have no affiliation with any political party.\n2. Amendments to the constitution require supervisory body approval and a two-thirds majority.\n3. Only the cabinet holds authority over administrative affairs.\n4. All members prioritize collective welfare over personal benefits.",
  },
  {
    title: "Constitution (Part II)",
    gradient: "linear-gradient(145deg, #0F766E 0%, #0D9488 100%)",
    content:
      "5. No official or member may use IYEF for personal promotion.\n6. Failure to pay membership dues for five consecutive months may terminate membership.\n7. Every member holds the right to audit accounts at any time.\n8. IYEF reserves the authority to expel anyone violating its constitution.",
  },
];

const objectives = [
  { title: "Organizing Workshops", desc: "Conduct educational & training workshops introducing youth to Quranic teachings and the life of Ahlul Bayt." },
  { title: "Promoting Values", desc: "Foster religious, intellectual, moral, and spiritual values to cultivate righteous individuals." },
  { title: "Support for Needy Children", desc: "Assist underprivileged and deserving children in their education so they become self-reliant." },
  { title: "Scholarships for Talent", desc: "Facilitate admissions for capable students into top domestic and international institutions." },
  { title: "Strengthening Economy", desc: "Establish trade centers and committees to support sustainable community economic growth." },
  { title: "Units & Collaboration", desc: "Build national and international units to foster academic and religious collaboration." },
  { title: "National Protection", desc: "Safeguard the nation's educational, cultural, economic, touristic, and geographical values." },
  { title: "Promoting Human Values", desc: "Encourage peaceful coexistence and unity beyond sectarian or regional differences." },
  { title: "Educational Study Tours", desc: "Organize study tours and seminars connecting youth with history and future opportunities." },
  { title: "Developing Potential", desc: "Create supportive environments that nurture the talents and abilities of the younger generation." },
  { title: "Welfare Partnerships", desc: "Collaborate with welfare organizations to solve fundamental educational challenges." },
  { title: "Professional Excellence", desc: "Support deserving students excelling in medicine, engineering, education, politics, and economics." },
  { title: "Building Institutions", desc: "Establish schools, madrasas, colleges, universities, and vocational training centers." },
];

const structureCards = [
  {
    title: "Membership",
    points: [
      "Eligibility: Students above matriculation level who agree with IYEF's aims.",
      "Commitment: Must pledge to abide by the constitution.",
      "Qualities: Ethical, virtuous, intelligent, capable, and hardworking.",
      "Integrity: Honest and dedicated to welfare activities.",
      "Supporter: Anyone aligned with our mission may join as a supporter.",
    ],
  },
  {
    title: "Supervision (Nazarat)",
    points: [
      "Role: Supervisory council acts as guide and patron of the foundation.",
      "Composition: Comprises religious scholars and subject-matter experts.",
      "Authority: Empowered to formulate organizational laws and policies.",
      "Alignment: All members must uphold the core mission.",
    ],
  },
  {
    title: "Unit, Division & Center",
    points: [
      "Unit: Established in any institution or locality with 8–10 eligible members.",
      "Division: Each administratively divided district forms a division.",
      "Center: Headquartered in Roundu (Skardu), serving all surrounding regions.",
    ],
  },
  {
    title: "Our Commitment",
    points: [
      "Educational Progress: Practical steps to raise academic standards.",
      "Study Circles: Regular peer and mentor-led study circles.",
      "Pre-Board System: Standardized pre-board examinations for 9th & 10th.",
      "Competitions & Seminars: Quiz competitions and intellectual conferences.",
    ],
  },
];

const officeBearers = [
  {
    role: "President",
    duties: [
      "Safeguards the mission, vision, and objectives of IYEF.",
      "Accountable for overall organizational management and performance.",
      "Holds authority to approve or decline membership applications.",
      "Enforces constitutional discipline and oversees all office bearers.",
      "Elected by the supervisory council and divisional presidents.",
    ],
  },
  {
    role: "Vice President",
    duties: [
      "Exercises complete executive authority in the President's absence.",
      "Leads member training and capacity-building programs under supervision.",
    ],
  },
  {
    role: "General Secretary",
    duties: [
      "Maintains official records, minutes, and documentation.",
      "Prepares and presents the annual organizational report.",
      "Coordinates communication across all divisions and units.",
      "Organizes and manages official meetings and assemblies.",
    ],
  },
  {
    role: "Finance Secretary",
    duties: [
      "Manages monthly dues, donations, and financial collections.",
      "Maintains transparent membership fee systems.",
      "Conducts regular financial audits for accountability.",
      "Prepares monthly and annual budgets and oversees trade initiatives.",
    ],
  },
];

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          py: { xs: 7, md: 10 },
          backgroundImage: `linear-gradient(135deg, rgba(4, 47, 36, 0.90) 0%, rgba(6, 78, 59, 0.84) 55%, rgba(15, 118, 110, 0.80) 100%), url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#FFFFFF",
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <Box
              component="img"
              src={logo}
              alt="IYEF Crest"
              sx={{
                width: { xs: 120, sm: 150, md: 170 },
                height: { xs: 120, sm: 150, md: 170 },
                borderRadius: "50%",
                objectFit: "cover",
                border: "4px solid #34D399",
                boxShadow: "0 16px 40px rgba(0, 0, 0, 0.35)",
                bgcolor: "#FFFFFF",
                mb: 2.5,
              }}
            />

            <Chip
              icon={<VerifiedIcon sx={{ color: "#34D399 !important" }} />}
              label="Roundu, Skardu • Gilgit-Baltistan"
              sx={{
                bgcolor: "rgba(16, 185, 129, 0.18)",
                color: "#D1FAE5",
                border: "1px solid rgba(52, 211, 153, 0.4)",
                fontWeight: 600,
                mb: 2,
              }}
            />

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.9rem", sm: "2.7rem", md: "3.4rem" },
                fontWeight: 800,
                letterSpacing: 0.5,
                maxWidth: 900,
                mb: 1.5,
              }}
            >
              IQRA YOUTH EDUCATIONAL FOUNDATION
            </Typography>

            <Typography
              variant="body1"
              sx={{
                maxWidth: 720,
                color: "rgba(236, 253, 245, 0.88)",
                fontSize: { xs: "0.98rem", md: "1.12rem" },
                mb: 3.5,
                lineHeight: 1.7,
              }}
            >
              Empowering students with quality education, ethical character, standardized Pre-Board
              examinations, and merit scholarships for a brighter future.
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "center" }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate(user ? "/pre_board" : "/signup")}
                sx={{
                  bgcolor: "#10B981",
                  color: "#042F24",
                  fontWeight: 800,
                  px: 3.5,
                  py: 1.3,
                  "&:hover": { bgcolor: "#34D399" },
                }}
              >
                {user ? "Register for Pre-Board" : "Create Student Account"}
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<SchoolIcon />}
                onClick={() => navigate("/results")}
                sx={{
                  color: "#ECFDF5",
                  borderColor: "#34D399",
                  px: 3.5,
                  py: 1.3,
                  "&:hover": {
                    bgcolor: "rgba(52, 211, 153, 0.15)",
                    borderColor: "#6EE7B7",
                  },
                }}
              >
                Check Exam Results
              </Button>
            </Box>
          </Box>

          {/* Mission & Constitution Cards */}
          <Grid container spacing={3} sx={{ mt: 5 }}>
            {missionCards.map((card) => (
              <Grid item xs={12} md={4} key={card.title}>
                <Paper
                  elevation={0}
                  sx={{
                    height: "100%",
                    p: 3,
                    borderRadius: 3,
                    background: card.gradient,
                    color: "#FFFFFF",
                    border: "1px solid rgba(167, 243, 208, 0.25)",
                    boxShadow: "0 14px 32px rgba(0, 0, 0, 0.24)",
                  }}
                >
                  <Typography variant="h6" fontWeight={800} sx={{ mb: 1.5, color: "#A7F3D0" }}>
                    {card.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      whiteSpace: "pre-line",
                      lineHeight: 1.75,
                      color: "rgba(255,255,255,0.92)",
                    }}
                  >
                    {card.content}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Quick Access Portal */}
      <Section />

      {/* Objectives and Goals */}
      <Box sx={{ bgcolor: "#ECFDF5", py: 7, borderTop: "1px solid #D1FAE5", borderBottom: "1px solid #D1FAE5" }}>
        <Container maxWidth="xl">
          <Box textAlign="center" mb={4.5}>
            <Chip label="Vision in Action" sx={{ bgcolor: "#064E3B", color: "#A7F3D0", fontWeight: 700, mb: 1.5 }} />
            <Typography variant="h4" fontWeight={800} color="#064E3B">
              Objectives & Goals
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {objectives.map((obj, idx) => (
              <Grid item xs={12} sm={6} md={4} key={obj.title}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    height: "100%",
                    borderRadius: 3,
                    border: "1px solid #A7F3D0",
                    bgcolor: "#FFFFFF",
                    display: "flex",
                    gap: 2,
                    alignItems: "flex-start",
                    transition: "0.2s",
                    "&:hover": {
                      borderColor: "#059669",
                      boxShadow: "0 10px 24px rgba(5, 150, 105, 0.1)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      minWidth: 34,
                      height: 34,
                      borderRadius: "10px",
                      bgcolor: "#D1FAE5",
                      color: "#064E3B",
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.88rem",
                    }}
                  >
                    {idx + 1}
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700} color="#0F291E" gutterBottom>
                      {obj.title}
                    </Typography>
                    <Typography variant="body2" color="#3F6254" sx={{ lineHeight: 1.6 }}>
                      {obj.desc}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Organizational Structure */}
      <Container maxWidth="xl" sx={{ py: 7 }}>
        <Box textAlign="center" mb={4.5}>
          <Typography variant="h4" fontWeight={800} color="#064E3B">
            Organizational Framework
          </Typography>
          <Typography variant="body1" color="#3F6254" sx={{ mt: 0.8 }}>
            How IYEF operates across units, divisions, and supervisory councils
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {structureCards.map((item) => (
            <Grid item xs={12} sm={6} md={3} key={item.title}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid #D1FAE5",
                  borderTop: "4px solid #059669",
                  bgcolor: "#FFFFFF",
                }}
              >
                <Typography variant="h6" fontWeight={800} color="#064E3B" gutterBottom>
                  {item.title}
                </Typography>
                <Box component="ul" sx={{ pl: 2, m: 0, display: "flex", flexDirection: "column", gap: 1 }}>
                  {item.points.map((pt) => (
                    <Typography component="li" variant="body2" color="#3F6254" key={pt} sx={{ lineHeight: 1.6 }}>
                      {pt}
                    </Typography>
                  ))}
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Office Bearers */}
        <Box textAlign="center" mt={8} mb={4}>
          <Chip label="Leadership & Governance" sx={{ bgcolor: "#D1FAE5", color: "#064E3B", fontWeight: 700, mb: 1.5 }} />
          <Typography variant="h4" fontWeight={800} color="#064E3B">
            Office Bearers
          </Typography>
          <Typography variant="body1" color="#3F6254" sx={{ mt: 0.8 }}>
            Responsible for the smooth running and accountability of the foundation
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {officeBearers.map((bearer) => (
            <Grid item xs={12} sm={6} md={3} key={bearer.role}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: "100%",
                  borderRadius: 3,
                  background: "linear-gradient(180deg, #FFFFFF 0%, #F0FDF4 100%)",
                  border: "1px solid #A7F3D0",
                }}
              >
                <Typography variant="h6" fontWeight={800} color="#047857" gutterBottom>
                  {bearer.role}
                </Typography>
                <Box component="ul" sx={{ pl: 2, m: 0, display: "flex", flexDirection: "column", gap: 1 }}>
                  {bearer.duties.map((duty) => (
                    <Typography component="li" variant="body2" color="#3F6254" key={duty} sx={{ lineHeight: 1.6 }}>
                      {duty}
                    </Typography>
                  ))}
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Home;
