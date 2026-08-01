import { Navigate, Routes, Route } from "react-router-dom";
import Home from "./components/landing/Home";
import Layout from "./components/common/Layout";

import LoginForm from "./components/common/LoginForm";

import UserDashboard from "./components/users/UserDashboard";
import UserProfile from "./components/users/UserProfile";

import AdminDashboard from "./components/admin/AdminDashboard";
import CompanyDashboard from "./components/companies/CompanyDashboard";
import OrganizationDashboard from "./components/organizations/OrganizationDashboard";
import Dashboard from "./components/Dashboard";

import ProjectCreateForm from "./components/projects/ProjectCreateForm";
import ProjectDetails from "./components/projects/ProjectDetails";
import CreateChallengeForm from "./components/projects/challenge-creation/CreateChallengeForm";

import ChallengeLayout from "./components/common/challenges/ChallengeLayout";
import ChallengeDetail from "./components/common/challenges/challenge-detail/ChallengeDetail";
import MyChallengesPage from "./components/common/challenges/my-challenges/MyChallengesPage";

import MapPage from "./components/common/challenges/MapPage";
import ProjectsPage from "./components/projects/ProjectsPage";

import ValidationsPage from './components/validations/ValidationsPage'
import ParticipationsPage from "./participations/ParticipationsPage";

function App() {
  return (
    <>
     
        <Routes>
          <Route element={<Layout />}>
            {/* Landing */}
            <Route path="/" element={<Home />} />

            <Route path="/mapa" element={<MapPage />} />

            {/* Dashboard generales */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/admin" element={<AdminDashboard />} />
            <Route path="/dashboard/empresa" element={<CompanyDashboard />} />
            <Route path="/dashboard/organizacion" element={<OrganizationDashboard />} />
            <Route path="/dashboard/usuario" element={<UserDashboard />} />

            {/* Proyectos */}
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/proyectos" element={<Navigate to="/projects" replace />} />
            <Route path="/proyecto/:id" element={<ProjectDetails />} />
            <Route path="/crear-proyecto" element={<ProjectCreateForm />} />
            <Route path="/proyectos/:id/crear-reto" element={<CreateChallengeForm />} />
            <Route path="/proyecto/:id/crear-reto" element={<CreateChallengeForm />} />


            {/* Retos */}
            <Route path="/retos" element={<ChallengeLayout />} />
            <Route path="/retos/:id" element={<ChallengeDetail />} />
            <Route path="/mis-retos" element={<MyChallengesPage />} />

            {/* Perfil */}
            <Route path="/perfil" element={<UserProfile />} />

            {/* Acceso de demostración */}
            <Route path="/login" element={<div className="pt-28 pb-20 flex justify-center"><LoginForm onClose={() => {}} /></div>} />
            <Route path="/registro" element={<Navigate to="/login" replace />} />

            <Route path="/validations" element={<ValidationsPage/>}/>
            <Route path="/participations" element={<ParticipationsPage/>}/>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
    
    </>
  );
}

export default App;
