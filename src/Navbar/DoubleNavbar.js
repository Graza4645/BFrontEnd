



// =====================================================
//  REACT & ROUTER IMPORTS
// =====================================================
import { Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { UnstyledButton, Tooltip } from '@mantine/core';
import classes from './DoubleNavbar.module.css';
import { useNavigate } from 'react-router-dom';


import EmployeeForm from '../Clinical/EmployeeForm';

// import { Tooltip } from '@mantine/core';

// =====================================================
//  PAGE IMPORTS
// =====================================================


// =====================================================
//  ICON IMPORTS (Lucide)
// =====================================================
import { Home, Users, DollarSign, BarChart2, FileMinus, ClipboardCheck, Calendar, Menu, Building, ArrowLeftRight, LogOut, Stethoscope, Wrench, FileText} from "lucide-react";
// import EmployeeDetails from '../Clinical/EmployeeDetails';
import TableScrollArea from '../Clinical/TableScrollArea';


// =====================================================
//  ICON COMPONENTS (NEW COLORFUL SET)
// =====================================================
export const IconDashboard = ({ size = 20 }) => <Home size={size} color="#607D8B" />;
export const IconClinical = ({ size = 20 }) => <Stethoscope size={size} color="#607D8B" />;
export const IconNonClinical = ({ size = 20 }) => <Users size={size} color="#607D8B" />;
export const IconEquipment = ({ size = 20 }) => <Wrench size={size} color="#607D8B" />;
export const IconGenerateDocuments = ({ size = 20 }) => <FileText size={size} color="#607D8B" />;
export const IconFee = ({ size = 20 }) => <DollarSign size={size} color="#607D8B" />;
export const IconIncome = ({ size = 20 }) => <BarChart2 size={size} color="#607D8B" />;
export const IconExpenses = ({ size = 20 }) => <FileMinus size={size} color="#607D8B" />;
export const IconExam = ({ size = 20 }) => <ClipboardCheck size={size} color="#607D8B" />;
export const IconAttendance = ({ size = 20 }) => <Calendar size={size} color="#607D8B" />;
export const IconMenu2 = ({ size = 20 }) => <Menu size={size} color="#607D8B" />;
export const IconHostel = ({ size = 20 }) => <Building size={size} color="#607D8B" />;
export const IconSwitchHorizontal = ({  size = 20 }) => <ArrowLeftRight size={size} color="#607D8B" />;
export const IconLogout = ({ size = 20 }) => <LogOut size={size} color="#607D8B" />;

// =====================================================
//  MENU DATA WITH NEW ICONS
// =====================================================
const mainLinksMockdata = [
  {
    icon: IconDashboard,
    label: 'DashBoard',
    route: '/dashboard',
    subLinks: [],
  },
  {
    icon: IconClinical,
    label: 'Employee',
    subLinks: [
      { label: 'Add Employee', route:'/employee_form' },
      { label: 'Employee List', route: '/employee_details' },
     
    ],
  },
  {
    icon: IconNonClinical,
    label: 'Non Clinical',
    subLinks: [
               { label: 'New Entry', route:'/non-clinical-entry' },
               { label: 'Non-Clinical Details', route: '/non-clinical-details' },
    ],
  },
  {
    icon: IconEquipment,
    label: 'Equipment',
    subLinks: [
               { label: 'New Entry', route : '/student/details' },
               { label: 'Equipment Details', route : '/student/admission' },
              
    ],
  },
  {
    icon: IconGenerateDocuments,
    label: 'Generate Documents',
    subLinks: [{ label: 'Fee In Progress..' }],
  },
  
   {
    icon: IconGenerateDocuments,
    label: 'Master Setup',
    subLinks: [
       { label: 'Employee Master SetUp' },
        { label: 'Non Clinic Master SetUp' },
         { label: 'Equipment Master SetUp' }
      
      ],
  },
  

  ];

// =====================================================
//  COMPONENT: DoubleNavbar
// =====================================================
export function DoubleNavbar() {

  const [collapsed, setCollapsed] = useState(true);
  const [activeMain, setActiveMain] = useState('DashBoard');
  const [activeSub, setActiveSub] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [openMenuLabel, setOpenMenuLabel] = useState('');

  const navigate = useNavigate();

  const toggleSubmenu = (label) => setOpenMenuLabel(prev => prev === label ? '' : label);

  function handleClick(route) {
    if(route) navigate(route);
  }

  // ============================
  //  MAP MENU LINKS
  // ============================
  const mainLinks = mainLinksMockdata.map(link => {
    const hasSubLinks = link.subLinks && link.subLinks.length > 0;
    const isOpen = openMenuLabel === link.label;

    return (
      <div key={link.label} style={{fontWeight:"700"}}>
        <UnstyledButton
          onClick={() => {
            if (hasSubLinks) {
              toggleSubmenu(link.label);
              setActiveMain(link.label);
              setActiveSub('');
            } else {
              setActiveMain(link.label);
              setActiveSub('');
              setOpenMenuLabel('');
              handleClick(link.route);
            }
          }}
          className={`${classes.mainLink} ${activeMain === link.label ? classes.active : ''}`}
        >

          {/* ICON */}
          <span className={classes.iconWrapper}
            onClick={() => {
              if (collapsed && hasSubLinks) {
                setCollapsed(false);
                toggleSubmenu(link.label);
              } else if (collapsed && !hasSubLinks) {
                handleClick(link.route);
              }
            }}
          >
            {collapsed ? (
              <Tooltip label={link.label} position="right" withArrow style={{backgroundColor : "#757575"}}>
                <div>
                  <link.icon size={20} />
                </div>
              </Tooltip>
            ) : (
              <link.icon size={20} />
            )}
          </span>

          {/* LABEL */}
          {!collapsed && (
            <span className={classes.linkLabelWrapper}>
              <span className={classes.linkLabel}>{link.label}</span>
              {hasSubLinks && <span className={classes.submenuArrow}>{isOpen ? '▼' : '▶'}</span>}
            </span>
          )}
        </UnstyledButton>

        {/* SUBMENU */}
        {!collapsed && isOpen && hasSubLinks && (
          <div className={classes.subLinkGroup}>
            {link.subLinks.map(sub => (
              <div
                key={sub.label}
                className={`${classes.subLink} ${activeSub === sub.label || window.location.pathname === sub.route ? classes.activeSub : ''}`}
                onClick={() => {
                  setActiveSub(sub.label);
                  setActiveMain(link.label);
                  handleClick(sub.route);
                }}
              >
                {sub.label}
              </div>
            ))}
          </div>
        )}

      </div>
    );
  });

  // ============================
  //  CLOCK
  // ============================

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDate(new Date().toLocaleString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }));
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  // ============================
  //  RETURN JSX
  // ============================
  return (
    <div className={classes.topDiv}>

      {/* SIDEBAR */}
      <nav className={`${classes.navbar} ${collapsed ? classes.collapsed : classes.expanded}`}>
        <div className={classes.topSection}>
          <UnstyledButton
            onClick={() => setCollapsed(c => !c)}
            className={classes.toggleButton}
          >
            <Tooltip label="Menu" position="right" withArrow style={{backgroundColor : "#757575"}}>
              <div>
                <IconMenu2 size={20} />
              </div>
            </Tooltip>
          </UnstyledButton>
        </div>
        <div className={classes.linksContainer}>{mainLinks}</div>
        <div className={classes.bottomLinks}>
          <UnstyledButton
            onClick={() => handleClick('/change-account')}
            className={classes.mainLink}
          >
            <span className={classes.iconWrapper}>
              {collapsed ? (
                <Tooltip label="Change account" position="right" withArrow style={{backgroundColor : "#757575"}}>
                  <div>
                    <IconSwitchHorizontal size={20} />
                  </div>
                </Tooltip>
              ) : (
                <IconSwitchHorizontal size={20} />
              )}
            </span>
            {!collapsed && (
              <span className={classes.flowtext}>Change Account</span>
            )}
          </UnstyledButton>
          <UnstyledButton
            onClick={() => handleClick('/logout')}
            className={classes.mainLink}
          >
            <span className={classes.iconWrapper}>
              {collapsed ? (
                <Tooltip label="Logout" position="right" withArrow style={{backgroundColor : "#757575" }}>
                  <div>
                    <IconLogout size={20} />
                  </div>
                </Tooltip>
              ) : (
                <IconLogout size={20} />
              )}
            </span>
            {!collapsed && (
              <span className={classes.linkLabel} style={{color : "red", fontWeight: "700"}}>Logout</span>
            )}
          </UnstyledButton>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <div className={classes.sideparent}>
        <div className={classes.header}>
          <div className={classes.logout}><label className={classes.flowtext} style={{fontSize : "17px"}}>MEDCOMPLY 360</label><label className={classes.flowtext} style={{fontSize : "17px"}}>{currentDate}</label>
          </div>
           
        </div>

        <div className={classes.consumerparent} style={{ height: '100%' }}>
          <Routes>
             <Route path="/employee_form" element={<EmployeeForm />} />
             {/* <Route path="/employee_details" element={<EmployeeDetails />}/>" */}
             <Route path="/employee_details" element={<TableScrollArea />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
