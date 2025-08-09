// import React, { useState } from 'react';
// import { Menu, X, User, LogOut, Home, FileText, BookOpen, BarChart3 } from 'lucide-react';

// const OffcanvasNavbar = ({ user, handleLogout, activeSection, setActiveSection }) => {
//   const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);

//   const toggleOffcanvas = () => {
//     setIsOffcanvasOpen(!isOffcanvasOpen);
//   };

//   const closeOffcanvas = () => {
//     setIsOffcanvasOpen(false);
//   };

//   const handleNavClick = (section) => {
//     setActiveSection(section);
//     closeOffcanvas();
//   };

//   const navItems = [
//     { id: 'dashboard', label: 'Dashboard', icon: Home },
//     { id: 'submit', label: 'Submit Credentials', icon: FileText },
//     { id: 'status', label: 'Submission Status', icon: BarChart3 },
//     { id: 'exams', label: 'Exams', icon: BookOpen }
//   ];

//   return (
//     <>
//       {/* Top Navigation Bar */}
//       <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
//         <div className="container-fluid">
//           {/* Menu Toggle Button */}
//           <button
//             className="btn btn-outline-light me-3"
//             type="button"
//             onClick={toggleOffcanvas}
//             aria-label="Toggle navigation"
//           >
//             <Menu size={20} />
//           </button>

//           {/* Brand */}
//           <span className="navbar-brand mb-0 h1">User Portal</span>

//           {/* User Info - Desktop */}
//           {/* {user && (
//             <div className="navbar-nav ms-auto d-none d-lg-flex">
//               <span className="navbar-text me-3">
//                 <User size={16} className="me-1" />
//                 Welcome, {user.firstname} {user.lastname}
//               </span>
//               <button 
//                 className="btn btn-outline-light btn-sm" 
//                 onClick={handleLogout}
//               >
//                 <LogOut size={16} className="me-1" />
//                 Logout
//               </button>
//             </div>
//           )} */}
//         </div>
//       </nav>

//       {/* Offcanvas Overlay */}
//       {isOffcanvasOpen && (
//         <div 
//           className="offcanvas-backdrop show" 
//           onClick={closeOffcanvas}
//           style={{ zIndex: 1040 }}
//         />
//       )}

//       {/* Offcanvas Menu */}
//       <div 
//         className={`offcanvas offcanvas-start ${isOffcanvasOpen ? 'show' : ''}`}
//         style={{ 
//           visibility: isOffcanvasOpen ? 'visible' : 'hidden',
//           zIndex: 1045,
//           width: '280px'
//         }}
//       >
//         {/* Offcanvas Header */}
//         <div className="offcanvas-header bg-primary text-white">
//           <h5 className="offcanvas-title">
//             <User size={20} className="me-2" />
//             Navigation Menu
//           </h5>
//           <button
//             type="button"
//             className="btn-close btn-close-white"
//             onClick={closeOffcanvas}
//             aria-label="Close"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Offcanvas Body */}
//         <div className="offcanvas-body p-0">
//           {/* User Profile Section */}
//           {user && (
//             <div className="bg-light p-3 border-bottom">
//               <div className="d-flex align-items-center">
//                 <div 
//                   className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
//                   style={{ width: '50px', height: '50px' }}
//                 >
//                   <User size={24} />
//                 </div>
//                 <div>
//                   <h6 className="mb-0">{user.firstname} {user.lastname}</h6>
//                   <small className="text-muted">{user.email}</small>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Navigation Items */}
//           <ul className="nav nav-pills flex-column">
//             {navItems.map((item) => {
//               const IconComponent = item.icon;
//               return (
//                 <li key={item.id} className="nav-item">
//                   <button
//                     className={`nav-link w-100 text-start d-flex align-items-center px-3 py-3 border-0 bg-transparent ${
//                       activeSection === item.id ? 'active' : 'text-dark'
//                     }`}
//                     onClick={() => handleNavClick(item.id)}
//                     style={{
//                       borderRadius: '0',
//                       borderBottom: '1px solid #dee2e6'
//                     }}
//                   >
//                     <IconComponent size={20} className="me-3" />
//                     {item.label}
//                   </button>
//                 </li>
//               );
//             })}
//           </ul>

//           {/* Logout Button - Mobile */}
//           <div className="mt-auto p-3 border-top">
//             <button 
//               className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center"
//               onClick={() => {
//                 handleLogout();
//                 closeOffcanvas();
//               }}
//             >
//               <LogOut size={16} className="me-2" />
//               Logout
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Add top padding to body content to account for fixed navbar */}
//       <style jsx>{`
//         body {
//           padding-top: 76px;
//         }
        
//         .offcanvas-backdrop {
//           background-color: rgba(0, 0, 0, 0.5);
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100vw;
//           height: 100vh;
//         }
        
//         .nav-link:hover {
//           background-color: #f8f9fa !important;
//         }
        
//         .nav-link.active {
//           background-color: #0d6efd !important;
//           color: white !important;
//         }
//       `}</style>
//     </>
//   );
// };

// export default OffcanvasNavbar;





import React, { useState } from 'react';
import { Menu, X, User, LogOut, Home, FileText, BookOpen, BarChart3 } from 'lucide-react';
import img1 from '../assets/compovinelogo.jpg';
import { useNavigate } from 'react-router-dom';

const OffcanvasNavbar = ({ user, handleLogout, activeSection, setActiveSection }) => {
  const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);
  const navigate = useNavigate();

  const toggleOffcanvas = () => {
    setIsOffcanvasOpen(!isOffcanvasOpen);
  };

  const closeOffcanvas = () => {
    setIsOffcanvasOpen(false);
  };

  // Fixed navigation handler
  const handleNavClick = (item) => {
    console.log('Navigating to:', item.route); // Debug log
    
    // Close offcanvas first
    closeOffcanvas();
    
    // Set active section if needed
    if (setActiveSection) {
      setActiveSection(item.id);
    }
    
    // Navigate to the route
    try {
      navigate(item.route);
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  // Updated navigation items with consistent routing
  const navItems = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: Home, 
      route: '/dashboard' 
    },
    { 
      id: 'submit', 
      label: 'Application Form', 
      icon: FileText, 
      route: '/dashboard/submit' 
    },
    { 
      id: 'status', 
      label: 'View Application', 
      icon: BarChart3, 
      route: '/dashboard/status' 
    },
    { 
      id: 'pre-interview', 
      label: 'Pre Interview Form', 
      icon: BookOpen, 
      route: '/dashboard/pre-interview' 
    },
    { 
      id: 'exams', 
      label: 'Exams', 
      icon: BookOpen, 
      route: '/dashboard/exams' 
    },
    { 
      id: 'results', 
      label: 'Results', 
      icon: BookOpen, 
      route: '/dashboard/results' 
    },
    { 
      id: 'profile', 
      label: 'Profile', 
      icon: User, // Changed to User icon for profile
      route: '/profile' // Changed to match dashboard pattern
    }
  ];

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-secondary fixed-top pb-4">
        <div className="container">
          {/* Brand */}
          <span className="navbar-brand mb-0">
            <img src={img1} alt="Compovine Logo" className="me-2" style={{ width: 150, height: 50 }} />
          </span>

          {/* Menu Toggle Button */}
          <button
            className="btn ms-auto btn-lg"
            type="button"
            onClick={toggleOffcanvas}
            aria-label="Toggle navigation"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* Offcanvas Overlay */}
      {isOffcanvasOpen && (
        <div 
          className="offcanvas-backdrop show" 
          onClick={closeOffcanvas}
          style={{ zIndex: 1040 }}
        />
      )}

      {/* Offcanvas Menu */}
      <div 
        className={`offcanvas offcanvas-start ${isOffcanvasOpen ? 'show' : ''}`}
        style={{ 
          visibility: isOffcanvasOpen ? 'visible' : 'hidden',
          zIndex: 1045,
          width: '280px'
        }}
      >
        {/* Offcanvas Header */}
        <div className="offcanvas-header bg-primary text-white">
          <h5 className="offcanvas-title">
            <User size={20} className="me-2" />
            Compovine 
          </h5>
          <button
            type="button"
            className="btn-close btn-close-white"
            onClick={closeOffcanvas}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Offcanvas Body */}
        <div className="offcanvas-body p-0">
          {/* User Profile Section */}
          {user && (
            <div className="bg-light p-3 border-bottom">
              <div className="d-flex align-items-center">
                <div 
                  className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
                  style={{ width: '50px', height: '50px' }}
                >
                  <User size={24} />
                </div>
                <div>
                  <h6 className="mb-0">{user.firstname} {user.lastname}</h6>
                  <small className="text-muted">{user.email}</small>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Items */}
          <ul className="nav nav-pills flex-column">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <li key={item.id} className="nav-item">
                  <button
                    className={`nav-link w-100 text-start d-flex align-items-center px-3 py-3 border-0 bg-transparent ${
                      activeSection === item.id ? 'active' : 'text-dark'
                    }`}
                    onClick={() => handleNavClick(item)}
                    style={{
                      borderRadius: '0',
                      borderBottom: '1px solid #dee2e6'
                    }}
                  >
                    <IconComponent size={20} className="me-3" />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Logout Button - Mobile */}
          <div className="mt-auto p-3 border-top">
            <button 
              className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center"
              onClick={() => {
                handleLogout();
                closeOffcanvas();
              }}
            >
              <LogOut size={16} className="me-2" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Add top padding to body content to account for fixed navbar */}
      <style jsx>{`
        body {
          padding-top: 76px;
        }
        
        .offcanvas-backdrop {
          background-color: rgba(0, 0, 0, 0.5);
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
        }
        
        .nav-link:hover {
          background-color: #f8f9fa !important;
        }
        
        .nav-link.active {
          background-color: #0d6efd !important;
          color: white !important;
        }
      `}</style>
    </>
  );
};

export default OffcanvasNavbar;