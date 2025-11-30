// src/Layouts/MainLayout.jsx
import Header1 from "./Header.jsx";
import Footer from "./Footer.jsx";
import { Outlet } from "react-router-dom";


const MainLayout = () => {
  return (
    <>
      <Header1 />
      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayout;
