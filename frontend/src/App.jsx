
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import BookParcel from "./pages/BookParcel";
import MyParcels from "./pages/MyParcels";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

// Lazy loading of Agent Panel
const AgentPanel = lazy(() => import("./pages/AgentPanel"));

function AppRoutes() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      {user && <Navbar />}

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>
          <Route path="/book" element={<BookParcel />} />
          <Route path="/my-parcels" element={<MyParcels />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["agent", "admin"]} />}>
          <Route
            path="/agent"
            element={
              <Suspense fallback={<h2>Loading Agent Panel...</h2>}>
                <AgentPanel />
              </Suspense>
            }
          />
        </Route>

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
