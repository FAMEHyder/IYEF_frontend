import { useState } from "react";
import { Box, Button, Container, Divider, Grid, Paper, Tab, Tabs, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../authContext/auth";
import logo from "../image/navbarLogo.png";
import bg from "../image/photo.png";
import Section from "./Section.jsx";

const constitutionPart1 = [
  { num: "01", text: "The organization shall remain strictly non-political with zero affiliation to any political party." },
  { num: "02", text: "Constitutional amendments require supervisory council approval and a two-thirds majority vote." },
  { num: "03", text: "Only the elected cabinet holds authority to manage administrative affairs of the foundation." },
  { num: "04", text: "All members shall prioritize collective educational welfare over personal benefit." },
];

const constitutionPart2 = [
  { num: "05", text: "No official or member may use the foundation's platform for personal promotion or gain." },
  { num: "06", text: "Failure to pay membership dues for five consecutive months may result in membership termination." },
  { num: "07", text: "Every member holds the right to audit organizational accounts at any time for transparency." },
  { num: "08", text: "The foundation reserves the authority to expel any individual violating the constitution." },
];

const objectives = [
  { title: "Educational Workshops", desc: "Conduct workshops introducing youth to Quranic teachings and the life of the Ahlul Bayt." },
  { title: "Moral & Spiritual Values", desc: "Foster religious, intellectual, and ethical character to cultivate responsible citizens." },
  { title: "Support for Deserving Youth", desc: "Provide sustained assistance for the education of underprivileged children so they become self-reliant." },
  { title: "Merit Scholarships", desc: "Facilitate admissions for talented students into prestigious domestic and international institutions." },
  { title: "Economic Strengthening", desc: "Establish trade centers and committees to strengthen community economic resilience." },
  { title: "National & Global Units", desc: "Build collaborative units at national and international levels to advance shared educational goals." },
  { title: "Cultural & National Protection", desc: "Safeguard educational, cultural, economic, touristic, and geographical heritage." },
  { title: "Humanitarian Harmony", desc: "Promote human values and peaceful coexistence beyond sectarian or regional divisions." },
  { title: "Academic Study Tours", desc: "Organize study tours and seminars connecting youth with history and future opportunities." },
  { title: "Nurturing Potential", desc: "Create supportive learning environments that unlock the latent abilities of younger generations." },
  { title: "Welfare Partnerships", desc: "Collaborate with welfare organizations to solve fundamental educational challenges." },
  { title: "Professional Pathways", desc: "Support deserving students excelling in medicine, engineering, governance, education, and economics." },
  { title: "Institutional Development", desc: "Establish schools, madrasas, colleges, universities, and vocational training centers." },
];

const structureCards = [
  {
    code: "01",
    title: "Membership",
    points: [
      "Open to students above matriculation level aligned with IYEF's mission.",
      "Requires a formal pledge to uphold the foundation's constitution.",
      "Grounded in integrity, diligence, and commitment to community welfare.",
    ],
  },
  {
    code: "02",
    title: "Supervision (Nazarat)",
    points: [
      "Supervisory council serves as the moral guide and patron of IYEF.",
      "Composed of respected religious scholars and subject-matter experts.",
      "Empowered to formulate constitutional laws and strategic policies.",
    ],
  },
  {
    code: "03",
    title: "Unit, Division & Center",
    points: [
      "Unit: Formed in any institution or locality with 8–10 eligible members.",
      "Division: Each administratively designated district operates as a division.",
      "Center: Headquartered in Roundu, Skardu, serving all surrounding regions.",
    ],
  },
  {
    code: "04",
    title: "Academic Commitment",
    points: [
      "Standardized Pre-Board examinations for 9th & 10th Science and Arts.",
      "Regular peer study circles, quiz competitions, and intellectual seminars.",
      "Measurable steps to elevate regional academic performance.",
    ],
  },
];

const officeBearers = [
  {
    role: "President",
    summary: "Chief executive custodian of IYEF's mission, constitutional integrity, and strategic direction.",
    duties: [
      "Safeguards the mission, vision, and constitutional objectives of IYEF.",
      "Accountable for overall organizational management and cabinet performance.",
      "Holds authority to approve or decline membership applications and enforce discipline.",
      "Elected jointly by the supervisory council and divisional presidents.",
    ],
  },
  {
    role: "Vice President",
    summary: "Deputy executive overseeing member training programs and acting in the President's stead.",
    duties: [
      "Exercises complete executive authority in the absence of the President.",
      "Directs training and capacity-building affairs under supervisory guidance.",
    ],
  },
  {
    role: "General Secretary",
    summary: "Central coordinator for official records, inter-divisional communication, and assemblies.",
    duties: [
      "Maintains official records, minutes, and institutional archives.",
      "Prepares and presents the annual organizational performance report.",
      "Coordinates active communication across all divisions and units.",
      "Organizes and manages official cabinet and general meetings.",
    ],
  },
  {
    role: "Finance Secretary",
    summary: "Steward of financial transparency, annual budgeting, audits, and membership dues.",
    duties: [
      "Oversees monthly financial collections and membership fee systems.",
      "Conducts regular internal audits to ensure complete accountability.",
      "Prepares monthly and annual budgets and guides trade initiatives.",
    ],
  },
];

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [constTab, setConstTab] = useState(0);
  const [bearerIdx, setBearerIdx] = useState(0);

  const activeConstitution = constTab === 0 ? constitutionPart1 : constitutionPart2;
  const activeBearer = officeBearers[bearerIdx];

  return (
    <Box>
      {/* Editorial Asymmetric Hero */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          pt: { xs: 6, md: 9 },
          pb: { xs: 7, md: 10 },
          background: "linear-gradient(180deg, #FAFCFB 0%, #EDF6F0 100%)",
          borderBottom: "1px solid #DCE7E0",
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">
            {/* Left Editorial Column */}
            <Grid item xs={12} md={7}>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  px: 1.6,
                  py: 0.6,
                  borderRadius: "999px",
                  bgcolor: "#D8F3DC",
                  border: "1px solid #B7E4C7",
                  mb: 3,
                }}
              >
                <VerifiedOutlinedIcon sx={{ fontSize: 15, color: "#1B4332" }} />
                <Typography
                  variant="caption"
                  sx={{ fontWeight: 700, color: "#1B4332", letterSpacing: "0.06em", textTransform: "uppercase" }}
                >
                  Roundu, Skardu • Gilgit-Baltistan
                </Typography>
              </Box>

              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "2.5rem", sm: "3.4rem", md: "4.1rem" },
                  lineHeight: 1.05,
                  color: "#081C15",
                  mb: 2.5,
                }}
              >
                Nurturing{" "}
                <Box component="span" sx={{ fontStyle: "italic", color: "#2D6A4F" }}>
                  educated,
                </Box>{" "}
                morally upright youth.
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "#4A6358",
                  fontSize: { xs: "1rem", md: "1.12rem" },
                  lineHeight: 1.75,
                  maxWidth: 580,
                  mb: 4,
                }}
              >
                Iqra Youth Educational Foundation empowers students across Baltistan through
                standardized Pre-Board examinations, merit scholarships, and ethical mentorship.
              </Typography>

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.8, mb: 5 }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => navigate(user ? "/pre_board" : "/signup")}
                  sx={{
                    bgcolor: "#1B4332",
                    color: "#FFFFFF",
                    px: 3.2,
                    py: 1.4,
                    "&:hover": { bgcolor: "#081C15" },
                  }}
                >
                  {user ? "Register for Pre-Board" : "Create Student Account"}
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  endIcon={<ArrowOutwardIcon fontSize="small" />}
                  onClick={() => navigate("/results")}
                  sx={{
                    px: 3,
                    py: 1.4,
                    borderColor: "#BFD4C7",
                    color: "#081C15",
                    bgcolor: "#FFFFFF",
                    "&:hover": { bgcolor: "#EDF6F0", borderColor: "#1B4332" },
                  }}
                >
                  Check Exam Results
                </Button>
              </Box>

              {/* Institutional Metrics Bar */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: 2,
                  pt: 3,
                  borderTop: "1px solid #D3E0D8",
                  maxWidth: 520,
                }}
              >
                {[
                  { value: "04", label: "Academic Streams" },
                  { value: "11", label: "Core Leaders" },
                  { value: "100%", label: "Merit-Driven" },
                ].map((stat) => (
                  <Box key={stat.label}>
                    <Typography
                      sx={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: { xs: "1.4rem", md: "1.75rem" },
                        fontWeight: 700,
                        color: "#1B4332",
                        lineHeight: 1.1,
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#4A6358", fontWeight: 600 }}>
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>

            {/* Right Visual Showcase Column */}
            <Grid item xs={12} md={5}>
              <Box sx={{ position: "relative", maxWidth: 480, mx: "auto" }}>
                {/* Offset Architectural Frame */}
                <Box
                  sx={{
                    position: "relative",
                    borderRadius: 4,
                    overflow: "hidden",
                    border: "1px solid #C6DDD0",
                    bgcolor: "#081C15",
                    aspectRatio: "4 / 4.4",
                    boxShadow: "0 28px 60px rgba(8, 28, 21, 0.14)",
                  }}
                >
                  <Box
                    component="img"
                    src={bg}
                    alt="IYEF Campus & Community"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      opacity: 0.85,
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(8,28,21,0.12) 0%, rgba(8,28,21,0.78) 100%)",
                    }}
                  />

                  {/* Top Crest Badge */}
                  <Box
                    sx={{
                      position: "absolute",
                      top: 20,
                      left: 20,
                      display: "flex",
                      alignItems: "center",
                      gap: 1.2,
                      bgcolor: "rgba(250, 252, 251, 0.92)",
                      backdropFilter: "blur(10px)",
                      px: 1.5,
                      py: 0.8,
                      borderRadius: "999px",
                      border: "1px solid #DCE7E0",
                    }}
                  >
                    <Box
                      component="img"
                      src={logo}
                      alt="IYEF Crest"
                      sx={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover" }}
                    />
                    <Typography variant="caption" fontWeight={800} color="#081C15">
                      EST. IYEF ROUNDU
                    </Typography>
                  </Box>

                  {/* Bottom Floating Card */}
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 20,
                      left: 20,
                      right: 20,
                      p: 2.2,
                      borderRadius: 3,
                      bgcolor: "rgba(8, 28, 21, 0.84)",
                      backdropFilter: "blur(14px)",
                      border: "1px solid rgba(216, 243, 220, 0.22)",
                      color: "#FFFFFF",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 0.6 }}>
                      <Typography variant="caption" sx={{ color: "#74C69D", fontWeight: 700, letterSpacing: "0.08em" }}>
                        PRE-BOARD PORTAL
                      </Typography>
                      <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#52B788" }} />
                    </Box>
                    <Typography variant="subtitle2" fontWeight={700} color="#FFFFFF">
                      9th & 10th Science / Arts Examinations
                    </Typography>
                    <Typography variant="caption" sx={{ color: "rgba(216, 243, 220, 0.78)" }}>
                      Online registration, receipt verification & digital marksheets.
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Bento Portal Grid */}
      <Section />

      {/* Split Mission & Interactive Constitution */}
      <Box sx={{ bgcolor: "#081C15", color: "#EDF6F0", py: { xs: 7, md: 10 } }}>
        <Container maxWidth="xl">
          <Grid container spacing={5} alignItems="stretch">
            <Grid item xs={12} md={5}>
              <Box sx={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <Box>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#74C69D",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      display: "block",
                      mb: 1.5,
                    }}
                  >
                    Our Mission
                  </Typography>
                  <Typography variant="h3" sx={{ color: "#FFFFFF", fontSize: { xs: "2rem", md: "2.6rem" }, mb: 2.5 }}>
                    Character & scholarship in equal measure.
                  </Typography>
                  <Typography variant="body1" sx={{ color: "rgba(216, 243, 220, 0.8)", lineHeight: 1.85 }}>
                    We nurture morally upright, educated, and capable youth through the teachings of
                    the Quran and the lives of the Holy Prophet (PBUH) and Ahlul Bayt—while
                    supporting deserving students with scholarships, workshops, and access to
                    premier institutions.
                  </Typography>
                </Box>

                <Box sx={{ mt: 4, pt: 3, borderTop: "1px solid rgba(216, 243, 220, 0.14)" }}>
                  <Typography variant="caption" sx={{ color: "#74C69D", fontWeight: 600 }}>
                    Non-political • Transparent • Community-audited
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={7}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, md: 4 },
                  borderRadius: 3,
                  bgcolor: "#0F291E",
                  border: "1px solid rgba(116, 198, 157, 0.2)",
                  color: "#EDF6F0",
                  height: "100%",
                }}
              >
                <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", mb: 3, gap: 2 }}>
                  <Typography variant="h6" fontWeight={700} color="#FFFFFF">
                    Foundation Constitution
                  </Typography>
                  <Tabs
                    value={constTab}
                    onChange={(_, v) => setConstTab(v)}
                    sx={{
                      minHeight: 36,
                      bgcolor: "#081C15",
                      borderRadius: 2,
                      p: 0.4,
                      "& .MuiTabs-indicator": { display: "none" },
                    }}
                  >
                    {["Articles 01–04", "Articles 05–08"].map((label, idx) => (
                      <Tab
                        key={label}
                        label={label}
                        sx={{
                          minHeight: 32,
                          py: 0.5,
                          px: 2,
                          borderRadius: 1.5,
                          fontSize: "0.8rem",
                          fontWeight: 700,
                          color: constTab === idx ? "#081C15 !important" : "#74C69D",
                          bgcolor: constTab === idx ? "#52B788" : "transparent",
                        }}
                      />
                    ))}
                  </Tabs>
                </Box>

                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  {activeConstitution.map((article, idx) => (
                    <Box key={article.num}>
                      <Box sx={{ display: "flex", gap: 2.5, py: 2, alignItems: "flex-start" }}>
                        <Typography
                          sx={{
                            fontFamily: '"JetBrains Mono", monospace',
                            fontSize: "0.82rem",
                            fontWeight: 700,
                            color: "#52B788",
                            pt: 0.2,
                          }}
                        >
                          {article.num}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "rgba(237, 246, 240, 0.9)", lineHeight: 1.7 }}>
                          {article.text}
                        </Typography>
                      </Box>
                      {idx < activeConstitution.length - 1 && (
                        <Divider sx={{ borderColor: "rgba(216, 243, 220, 0.1)" }} />
                      )}
                    </Box>
                  ))}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Objectives & Goals Architectural Index */}
      <Container maxWidth="xl" sx={{ py: { xs: 7, md: 10 } }}>
        <Box sx={{ mb: 5 }}>
          <Typography
            variant="caption"
            sx={{
              color: "#2D6A4F",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              display: "block",
              mb: 1,
            }}
          >
            Strategic Roadmap
          </Typography>
          <Typography variant="h3" sx={{ color: "#081C15", fontSize: { xs: "2rem", md: "2.6rem" } }}>
            Objectives & Goals
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {objectives.map((obj, idx) => (
            <Grid item xs={12} sm={6} md={4} key={obj.title}>
              <Box
                sx={{
                  pt: 2.2,
                  pb: 1,
                  borderTop: "1.5px solid #DCE7E0",
                  height: "100%",
                  transition: "border-color 0.2s",
                  "&:hover": { borderColor: "#1B4332" },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.5, mb: 0.8 }}>
                  <Typography
                    sx={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      color: "#40916C",
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </Typography>
                  <Typography variant="subtitle1" fontWeight={700} color="#081C15">
                    {obj.title}
                  </Typography>
                </Box>
                <Typography variant="body2" color="#4A6358" sx={{ lineHeight: 1.68, pl: 3.6 }}>
                  {obj.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Organizational Framework + Interactive Office Bearers */}
      <Box sx={{ bgcolor: "#EDF6F0", py: { xs: 7, md: 10 }, borderTop: "1px solid #DCE7E0" }}>
        <Container maxWidth="xl">
          <Box sx={{ mb: 5 }}>
            <Typography
              variant="caption"
              sx={{
                color: "#2D6A4F",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                display: "block",
                mb: 1,
              }}
            >
              Institutional Structure
            </Typography>
            <Typography variant="h3" sx={{ color: "#081C15", fontSize: { xs: "2rem", md: "2.5rem" } }}>
              Governance & Leadership
            </Typography>
          </Box>

          <Grid container spacing={2.5} sx={{ mb: 6 }}>
            {structureCards.map((item) => (
              <Grid item xs={12} sm={6} md={3} key={item.title}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    height: "100%",
                    borderRadius: 3,
                    border: "1px solid #D3E0D8",
                    bgcolor: "#FFFFFF",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: "#40916C",
                      mb: 1,
                    }}
                  >
                    {item.code}
                  </Typography>
                  <Typography variant="h6" fontWeight={700} color="#081C15" sx={{ mb: 1.5 }}>
                    {item.title}
                  </Typography>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    {item.points.map((pt) => (
                      <Typography variant="body2" color="#4A6358" key={pt} sx={{ lineHeight: 1.65 }}>
                        • {pt}
                      </Typography>
                    ))}
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>

          {/* Interactive Office Bearers Panel */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 3,
              border: "1px solid #C6DDD0",
              bgcolor: "#FFFFFF",
            }}
          >
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={4}>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#2D6A4F",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    display: "block",
                    mb: 1,
                  }}
                >
                  Executive Cabinet
                </Typography>
                <Typography variant="h5" fontWeight={800} color="#081C15" mb={2.5}>
                  Office Bearers
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                  {officeBearers.map((b, idx) => {
                    const active = bearerIdx === idx;
                    return (
                      <Button
                        key={b.role}
                        onClick={() => setBearerIdx(idx)}
                        sx={{
                          justifyContent: "space-between",
                          px: 2,
                          py: 1.2,
                          borderRadius: 2,
                          bgcolor: active ? "#1B4332" : "#F6FBF8",
                          color: active ? "#FFFFFF" : "#081C15",
                          border: active ? "1px solid #1B4332" : "1px solid #DCE7E0",
                          "&:hover": {
                            bgcolor: active ? "#081C15" : "#EDF6F0",
                          },
                        }}
                      >
                        <span>{b.role}</span>
                        <ArrowForwardIcon sx={{ fontSize: 16, opacity: active ? 1 : 0.4 }} />
                      </Button>
                    );
                  })}
                </Box>
              </Grid>

              <Grid item xs={12} md={8}>
                <Box
                  sx={{
                    p: { xs: 2.5, md: 3.5 },
                    borderRadius: 3,
                    bgcolor: "#FAFCFB",
                    border: "1px solid #DCE7E0",
                  }}
                >
                  <Typography variant="h5" fontWeight={800} color="#1B4332" gutterBottom>
                    {activeBearer.role}
                  </Typography>
                  <Typography variant="body2" color="#4A6358" sx={{ mb: 2.5, lineHeight: 1.7 }}>
                    {activeBearer.summary}
                  </Typography>
                  <Divider sx={{ mb: 2.5 }} />
                  <Grid container spacing={1.5}>
                    {activeBearer.duties.map((duty, i) => (
                      <Grid item xs={12} sm={6} key={duty}>
                        <Box sx={{ display: "flex", gap: 1.2, alignItems: "flex-start" }}>
                          <Typography
                            sx={{
                              fontFamily: '"JetBrains Mono", monospace',
                              fontSize: "0.75rem",
                              fontWeight: 700,
                              color: "#40916C",
                              pt: 0.3,
                            }}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </Typography>
                          <Typography variant="body2" color="#081C15" sx={{ lineHeight: 1.6 }}>
                            {duty}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
