import { useState } from "react";
import { Box, Container, Grid, Paper, Typography, Avatar, Chip, Divider } from "@mui/material";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";

import Zeeshan from "../Member/Me.jpg";
import Nawaz from "../Member/nawaz.jpg";
import Mubashir from "../Member/Mub.jpg";
import Mazahir from "../Member/Mazahir.jpg";
import Sharafat from "../Member/Sharafat.jpg";
import Fida from "../Member/Fida.jpg";
import Liaqat from "../Member/Liaqat.png";
import Shakeel from "../Member/Shakeel.jpg";
import Mubarak from "../Member/Mubarak.jpg";
import Zahid from "../Member/Zahid.jpg";
import ather from "../Member/ather.jpg";

const members = [
  {
    id: 1,
    name: "Zeeshan Haider",
    qualification: "BS Computer Science",
    institution: "University of Baltistan",
    image: Zeeshan,
    role: "Author of Web Application",
    profession: "Student at University of Baltistan",
    address: "Post Office Dambudas, Skardu, Baltistan",
    phone: "0355-4526991",
  },
  {
    id: 2,
    name: "Nawaz Ali",
    qualification: "BS Public Administration & Governance",
    institution: "NUML University Islamabad",
    image: Nawaz,
    role: "President of IYEF",
    profession: "Student at NUML University Islamabad",
    address: "Post Office Dambudas, Skardu, Baltistan",
    phone: "0344-5254658",
  },
  {
    id: 3,
    name: "Mubashir Hussain",
    qualification: "MS Zoology",
    institution: "Quaid-i-Azam University Islamabad",
    image: Mubashir,
    role: "Educational Secretary of IYEF",
    profession: "Student at Quaid-i-Azam University",
    address: "Post Office Dambudas, Skardu, Baltistan",
    phone: "0346-4640837",
  },
  {
    id: 4,
    name: "Mazahir Hussain",
    qualification: "BS Computer Science + B.Ed",
    institution: "Quaid-i-Azam University Islamabad",
    image: Mazahir,
    role: "Core Committee Member",
    profession: "Student at Quaid-i-Azam University",
    address: "Post Office Dambudas, Skardu, Baltistan",
    phone: "Not Provided",
  },
  {
    id: 5,
    name: "Fida Hussain",
    qualification: "MSc + B.Ed Zoology",
    institution: "Hazara University",
    image: Fida,
    role: "Core Committee Member",
    profession: "Biology Teacher at Green Hills Public School",
    address: "Post Office Dambudas, Skardu, Baltistan",
    phone: "0342-5450063",
  },
  {
    id: 6,
    name: "Liaqat Ali",
    qualification: "MA Islamic Management",
    institution: "Al-Mustafa International University",
    image: Liaqat,
    role: "Core Committee Member",
    profession: "Scholar at Al-Mustafa International University",
    address: "Post Office Dambudas, Skardu, Baltistan",
    phone: "+98 937 389 8372",
  },
  {
    id: 7,
    name: "Sharafat Hussain",
    qualification: "BS BBA",
    institution: "Iqra University Islamabad",
    image: Sharafat,
    role: "Information Secretary of IYEF",
    profession: "Business Graduate",
    address: "Post Office Dambudas, Skardu, Baltistan",
    phone: "0345-0881428",
  },
  {
    id: 8,
    name: "Shakeel Ahmad",
    qualification: "BS English Linguistics",
    institution: "University of Education Lahore",
    image: Shakeel,
    role: "Core Committee Member",
    profession: "English Teacher at Future Generation School & College",
    address: "Post Office Dambudas, Skardu, Baltistan",
    phone: "0347-5180423",
  },
  {
    id: 9,
    name: "Mubarak Ali",
    qualification: "BS Urdu",
    institution: "Lahore Leads University",
    image: Mubarak,
    role: "Core Committee Member",
    profession: "Academic Coordinator",
    address: "Post Office Dambudas, Skardu, Baltistan",
    phone: "0347-0414547",
  },
  {
    id: 10,
    name: "Zahid Ali",
    qualification: "BS International Relations",
    institution: "NUML University Islamabad",
    image: Zahid,
    role: "Finance Secretary of IYEF",
    profession: "Student at NUML University Islamabad",
    address: "Post Office Dambudas, Skardu, Baltistan",
    phone: "0319-6031700",
  },
  {
    id: 11,
    name: "Ather Ali",
    qualification: "Undergraduate Student",
    institution: "Public School and College Skardu",
    image: ather,
    role: "Examination Controller of IYEF",
    profession: "Teacher at Green Hills School System",
    address: "Post Office Dambudas, Skardu, Baltistan",
    phone: "0355-4435333",
  },
];

const Members = () => {
  const [selected, setSelected] = useState(members[0]);

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 5, md: 7 } }}>
      <Box mb={5}>
        <Typography
          variant="caption"
          sx={{ color: "#2D6A4F", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", display: "block", mb: 1 }}
        >
          Leadership Directory
        </Typography>
        <Typography variant="h3" sx={{ color: "#081C15", fontSize: { xs: "2rem", md: "2.8rem" } }}>
          Core Committee & Office Bearers
        </Typography>
        <Typography variant="body1" color="#4A6358" mt={0.8}>
          Select any member to inspect their academic credentials and role within IYEF.
        </Typography>
      </Box>

      <Grid container spacing={4} alignItems="flex-start">
        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: 3.5,
              bgcolor: "#081C15",
              color: "#EDF6F0",
              border: "1px solid #1B4332",
              position: { md: "sticky" },
              top: { md: 96 },
            }}
          >
            <Box textAlign="center">
              <Avatar
                src={selected.image}
                alt={selected.name}
                sx={{
                  width: 132,
                  height: 132,
                  mx: "auto",
                  mb: 2,
                  border: "2.5px solid #52B788",
                }}
              />
              <Typography variant="h5" fontWeight={700} color="#FFFFFF">
                {selected.name}
              </Typography>
              <Chip
                label={selected.role}
                size="small"
                sx={{ bgcolor: "#1B4332", color: "#D8F3DC", fontWeight: 700, mt: 1, mb: 1, border: "1px solid #40916C" }}
              />
            </Box>

            <Divider sx={{ borderColor: "rgba(216, 243, 220, 0.14)", my: 2.5 }} />

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Box sx={{ display: "flex", gap: 1.4, alignItems: "flex-start" }}>
                <SchoolOutlinedIcon fontSize="small" sx={{ color: "#74C69D", mt: 0.2 }} />
                <Typography variant="body2" sx={{ color: "rgba(237, 246, 240, 0.9)" }}>
                  <strong>{selected.qualification}</strong> — {selected.institution}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", gap: 1.4, alignItems: "flex-start" }}>
                <WorkOutlineIcon fontSize="small" sx={{ color: "#74C69D", mt: 0.2 }} />
                <Typography variant="body2" sx={{ color: "rgba(237, 246, 240, 0.85)" }}>
                  {selected.profession}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", gap: 1.4, alignItems: "flex-start" }}>
                <PhoneOutlinedIcon fontSize="small" sx={{ color: "#74C69D", mt: 0.2 }} />
                <Typography variant="body2" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: "0.82rem" }}>
                  {selected.phone}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", gap: 1.4, alignItems: "flex-start" }}>
                <LocationOnOutlinedIcon fontSize="small" sx={{ color: "#74C69D", mt: 0.2 }} />
                <Typography variant="body2" sx={{ color: "rgba(237, 246, 240, 0.85)" }}>
                  {selected.address}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Grid container spacing={2.5}>
            {members.map((member) => {
              const isSelected = selected.id === member.id;
              return (
                <Grid item xs={12} sm={6} lg={4} key={member.id}>
                  <Paper
                    onClick={() => setSelected(member)}
                    elevation={0}
                    sx={{
                      cursor: "pointer",
                      p: 2.5,
                      height: "100%",
                      borderRadius: 3,
                      border: isSelected ? "1.5px solid #1B4332" : "1px solid #DCE7E0",
                      bgcolor: isSelected ? "#EDF6F0" : "#FFFFFF",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      textAlign: "center",
                      transition: "all 0.22s cubic-bezier(0.16, 1, 0.3, 1)",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        borderColor: "#2D6A4F",
                      },
                    }}
                  >
                    <Avatar
                      src={member.image}
                      alt={member.name}
                      sx={{
                        width: 84,
                        height: 84,
                        mb: 1.6,
                        border: isSelected ? "2px solid #1B4332" : "1.5px solid #D3E0D8",
                      }}
                    />
                    <Typography variant="subtitle1" fontWeight={700} color="#081C15">
                      {member.name}
                    </Typography>
                    <Typography variant="caption" fontWeight={700} color="#2D6A4F" sx={{ mb: 0.4 }}>
                      {member.role}
                    </Typography>
                    <Typography variant="caption" color="#4A6358">
                      {member.qualification}
                    </Typography>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Members;
