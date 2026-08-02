import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/Dashboard";

// Temporary Pages
const Chat = () => <h1 className="text-white text-3xl">Chat</h1>;
const Agents = () => <h1 className="text-white text-3xl">Agents</h1>;
const Projects = () => <h1 className="text-white text-3xl">Projects</h1>;
const Documents = () => <h1 className="text-white text-3xl">Documents</h1>;
const Analytics = () => <h1 className="text-white text-3xl">Analytics</h1>;
const Settings = () => <h1 className="text-white text-3xl">Settings</h1>;

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}