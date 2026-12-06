import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider, CssBaseline, Box } from "@mui/material";
import theme from "./theme";
import { useAuthStore } from "./authContext/auth";

import Navbar from "./component/Navbar";
import Footer from "./component/Footer.jsx";
import Home from "./component/Home.jsx";
import SignIn from "./component/SignIn.jsx";
import SignUp from "./component/SignUp.jsx";
import Contact from "./component/Contact.jsx";
import Members from "./component/Members.jsx";
import Pre_board from "./component/Pre_board.jsx";
import Section from "./component/Section.jsx";
import UserProfile from "./component/UserProfile.jsx";
import Marksheet from "./component/Marksheet.jsx";
import RollNoForm from "./component/Rollno.jsx";
import NoticeBoard from "./component/NoticeBoard.jsx";

function App() {
  const fetchUserData = useAuthStore((state) => state.fetchUserData);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
          <Navbar />
          <Box component="main" sx={{ flexGrow: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/members" element={<Members />} />
              <Route path="/pre_board" element={<Pre_board />} />
              <Route path="/section" element={<Section />} />
              <Route path="/profile" element={<UserProfile />} />
              <Route path="/results" element={<RollNoForm />} />
              <Route path="/marksheet" element={<Marksheet />} />
              <Route path="/noticeboard" element={<NoticeBoard />} />
            </Routes>
          </Box>
          <Footer />
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
