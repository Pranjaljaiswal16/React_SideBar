import { BrowserRouter } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import MainRoutes from "./routes/MainRoutes";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Sidebar />
        <MainRoutes />
      </BrowserRouter>
    </div>
  );
};

export default App;
