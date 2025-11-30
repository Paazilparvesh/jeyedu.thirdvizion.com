import { Route, Routes, BrowserRouter } from "react-router-dom";

import MainLayout from "/src/Components/MainLayout.jsx";
import ScrollToTop from "/src/Utils/ScrollToTop.js";

import Login from "/src/Pages/Login.jsx";


import Home from "/src/Pages/HomePage.jsx";
import About from "/src/Pages/AboutPage.jsx";
import Contact from "/src/Pages/ContactPage.jsx";

import Courses from "/src/Pages/CoursePages/MainCourse.jsx";
import InnerCourse from "/src/Pages/CoursePages/InnerCourse.jsx";

import StudentDashboard from "/src/Pages/StudentDashboard.jsx";

function App() {


  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Layout routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/course/:slug" element={<Courses />} />
          
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/course/:id/:slug" element={<InnerCourse />} />
        <Route path="/student" element={<StudentDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;