import { useState } from "react";
import { Box, Container, Grid, Paper, Typography, Avatar, Chip, Divider } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";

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
    <Container maxWidth="xl" sx={{ py: 5 }}>
      <Box textAlign="center" mb={4.5}>
        <Chip label="Leadership & Core Committee" sx={{ bgcolor: "#D1FAE5", color: "#064E3B", fontWeight: 700, mb: 1.5 }} />
        <Typography variant="h4" fontWeight={800} color="#064E3B">
          Meet Our Team
        </Typography>
        <Typography variant="body1" color="#3F6254" mt={0.5}>
          Click any member card to view their full profile and role at IYEF
        </Typography>
      </Box>

      <Grid container spacing={4} alignItems="flex-start">
        {/* Selected Member Spotlight */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: 4,
              background: "linear-gradient(160deg, #042F24 0%, #064E3B 55%, #047857 100%)",
              color: "#FFFFFF",
              position: { md: "sticky" },
              top: { md: 96 },
              boxShadow: "0 20px 42px rgba(6, 78, 59, 0.22)",
            }}
          >
            <Box textAlign="center">
              <Avatar
                src={selected.image}
                alt={selected.name}
                sx={{
                  width: 150,
                  height: 150,
                  mx: "auto",
                  mb: 2,
                  border: "4px solid #34D399",
                  boxShadow: "0 10px 24px rgba(0,0,0,0.3)",
                }}
              />
              <Typography variant="h5" fontWeight={800}>
                {selected.name}
              </Typography>
              <Chip
                label={selected.role}
                size="small"
                sx={{ bgcolor: "#10B981", color: "#042F24", fontWeight: 800, mt: 1, mb: 2 }}
              />
            </Box>

            <Divider sx={{ borderColor: "rgba(167, 243, 208, 0.25)", my: 2 }} />

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.4 }}>
              <Box sx={{ display: "flex", gap: 1.2, alignItems: "flex-start" }}>
                <SchoolIcon fontSize="small" sx={{ color: "#34D399", mt: 0.2 }} />
                <Typography variant="body2">
                  <strong>{selected.qualification}</strong> — {selected.institution}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", gap: 1.2, alignItems: "flex-start" }}>
                <WorkOutlineIcon fontSize="small" sx={{ color: "#34D399", mt: 0.2 }} />
                <Typography variant="body2">{selected.profession}</Typography>
              </Box>
              <Box sx={{ display: "flex", gap: 1.2, alignItems: "flex-start" }}>
                <PhoneIcon fontSize="small" sx={{ color: "#34D399", mt: 0.2 }} />
                <Typography variant="body2">{selected.phone}</Typography>
              </Box>
              <Box sx={{ display: "flex", gap: 1.2, alignItems: "flex-start" }}>
                <LocationOnIcon fontSize="small" sx={{ color: "#34D399", mt: 0.2 }} />
                <Typography variant="body2">{selected.address}</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Member Grid */}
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
                      p: 2.2,
                      height: "100%",
                      borderRadius: 3,
                      border: isSelected ? "2px solid #059669" : "1px solid #D1FAE5",
                      bgcolor: isSelected ? "#ECFDF5" : "#FFFFFF",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      textAlign: "center",
                      transition: "0.22s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        borderColor: "#10B981",
                        boxShadow: "0 12px 26px rgba(6, 78, 59, 0.1)",
                      },
                    }}
                  >
                    <Avatar
                      src={member.image}
                      alt={member.name}
                      sx={{
                        width: 92,
                        height: 92,
                        mb: 1.5,
                        border: isSelected ? "3px solid #059669" : "2px solid #A7F3D0",
                      }}
                    />
                    <Typography variant="subtitle1" fontWeight={800} color="#064E3B">
                      {member.name}
                    </Typography>
                    <Typography variant="caption" fontWeight={700} color="#059669" sx={{ mb: 0.5 }}>
                      {member.role}
                    </Typography>
                    <Typography variant="caption" color="#3F6254">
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
