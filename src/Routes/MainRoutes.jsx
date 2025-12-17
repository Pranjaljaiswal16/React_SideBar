import { Route, Routes } from "react-router-dom";
import DashBoard from "../Pages/DashBoard";

const MainRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<DashBoard />} />
      </Routes>
    </>
  );
};

export default MainRoutes;
