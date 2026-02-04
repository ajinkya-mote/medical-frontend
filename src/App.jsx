import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./layout/Layout";
import DashboardPage from "./pages/DashboardPage";
import MedicinesPage from "./pages/MedicinesPage";
import LoginPage from "./pages/LoginPage";
import { useAuth } from "./context/AuthContext";

const Protected = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" />;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route
        path="/dashboard"
        element={
          <Protected>
            <Layout />
          </Protected>
        }
      >
        <Route index element={<DashboardPage />} />
      </Route>

      <Route
        path="/medicines"
        element={
          <Protected>
            <Layout />
          </Protected>
        }
      >
        <Route index element={<MedicinesPage />} />
      </Route>
    </Routes>
  );
}

export default App;
