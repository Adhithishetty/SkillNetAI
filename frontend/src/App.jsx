import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import AppShell from './components/layout/AppShell.jsx'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import NewProject from './pages/NewProject.jsx'
import Profile from './pages/Profile.jsx'
import Chat from './pages/Chat.jsx'
import Recommendations from './pages/Recommendations.jsx'
import PreviousProjects from './pages/PreviousProjects.jsx'
import DesignSystem from './pages/DesignSystem.jsx'
import About from './pages/About.jsx'
import Blog from './pages/Blog.jsx'
import Features from './pages/Features.jsx'
import Invites from './pages/invites.jsx'
import Learning from "./pages/Learning.jsx"
import HowItWorks from './pages/HowItWorks.jsx'
import Notifications from './pages/Notifications.jsx'
import Contact from './pages/Contact.jsx'
import CreateBlog from "./pages/CreateBlog.jsx"
import BlogDetail from './pages/BlogDetail.jsx'
const isAuthenticated = () => {
  const token = localStorage.getItem('token')
  return !!token
}

function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />
}

export default function App() {
  const location = useLocation()

  return (
    <Routes key={location.pathname}>

      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/about" element={<About />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:id" element={<BlogDetail />} />
      <Route path="/features" element={<Features />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/create-blog" element={<CreateBlog />} />

      {/* Protected Routes */}
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="project/:id" element={<ProjectDetail />} />
        <Route path="new-project" element={<NewProject />} />
        <Route path="profile" element={<Profile />} />
        <Route path="chat/:id" element={<Chat />} />
        <Route path="recommendations/:projectId" element={<Recommendations />} />
        <Route path="previous-projects" element={<PreviousProjects />} />
        <Route path="design-system" element={<DesignSystem />} />
        <Route path="invites" element={<Invites />} />
        <Route path="learning" element={<Learning />} />
        <Route path="notifications" element={<Notifications />} />
        
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  )
}

// import { Routes, Route, Navigate } from 'react-router-dom'
// import AppShell from './components/layout/AppShell.jsx'
// import Landing from './pages/Landing.jsx'
// import Login from './pages/Login.jsx'
// import Register from './pages/Register.jsx'
// import Dashboard from './pages/Dashboard.jsx'
// import ProjectDetail from './pages/ProjectDetail.jsx'
// import NewProject from './pages/NewProject.jsx'
// import Profile from './pages/Profile.jsx'
// import Chat from './pages/Chat.jsx'
// import Recommendations from './pages/Recommendations.jsx'
// import PreviousProjects from './pages/PreviousProjects.jsx'
// import DesignSystem from './pages/DesignSystem.jsx'
// import About from './pages/About.jsx'
// import Blog from './pages/Blog.jsx'
// import Features from './pages/Features.jsx'


// // Simple auth guard — replace with real auth logic
// const isAuthenticated = () => {
//   return sessionStorage.getItem('skillnet_auth') === 'true'
// }

// function ProtectedRoute({ children }) {
//   return isAuthenticated() ? children : <Navigate to="/login" replace />
// }

// export default function App() {
//   return (
//     <Routes>
//       {/* Public Routes */}

      
//       <Route path="/" element={<Landing />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />
//       <Route path="/about" element={<About />} />
//       <Route path="/blog" element={<Blog />} />
//       <Route path="/features" element={<Features />} />
//       <Route
//   path="/app/dashboard"
//   element={
//     <ProtectedRoute>
//       <Dashboard />
//     </ProtectedRoute>
//   }
// />


//       {/* Protected Routes inside AppShell */}
//       <Route
//         path="/app"
//         element={
//           <ProtectedRoute>
//             <AppShell />
//           </ProtectedRoute>
//         }
//       >
//         <Route index element={<Navigate to="/app/dashboard" replace />} />
//         <Route path="dashboard" element={<Dashboard />} />
//         <Route path="project/:id" element={<ProjectDetail />} />
//         <Route path="new-project" element={<NewProject />} />
//         <Route path="profile" element={<Profile />} />
//         <Route path="chat" element={<Chat />} />
//         <Route path="recommendations/:projectId" element={<Recommendations />} />
//         <Route path="previous-projects" element={<PreviousProjects />} />
//         <Route path="design-system" element={<DesignSystem />} />
//       </Route>

//       {/* Fallback */}
//       <Route path="*" element={<Navigate to="/" replace />} />
//     </Routes>
//   )
// }







