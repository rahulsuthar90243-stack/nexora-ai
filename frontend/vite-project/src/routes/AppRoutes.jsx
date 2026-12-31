
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router";

import AppLayout from "../layouts/AppLayout";

import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import Dashboard from "../features/dashboard/pages/Dashboard";
import Agents from "../features/agents/pages/Agents";
import Chat from "../features/chat/pages/Chat";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Authentication Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main Application Layout */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/chat" element={<Chat />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
















// import { BrowserRouter, Routes, Route, Navigate } from "react-router";

// import Login from "../features/auth/pages/Login";
// import Register from "../features/auth/pages/Register";
// import Dashboard from "../features/dashboard/pages/Dashboard";
// import Agents from "../features/agents/pages/Agents";
// import Chat from "../features/chat/pages/Chat";

// function AppRoutes() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Navigate to="/login" replace />} />

//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/agents" element={<Agents />} />
//         <Route path="/chat" element={<Chat />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default AppRoutes;