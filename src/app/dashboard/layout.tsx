"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  Box,
  Button,
  Typography,
  IconButton,
  Badge,
  Avatar,
  Tooltip,
} from "@mui/material";
import {
  SpaceDashboard as DashboardIcon,
  Business as BusinessIcon,
  FolderOpen as ProjectsIcon,
  ShowChart as AnalyticsIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  AccessTime as ClockIcon,
  Notifications as NotificationsIcon,
  Menu as MenuIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  People as PeopleIcon,
} from "@mui/icons-material";
import Logo from "@/components/Logo";
import { getLoggedInUser, logoutMock, isAuthenticated } from "@/lib/auth";
import adminMenu from "@/lib/menu.json";
import role2 from "@/lib/menu2.json";
import UserAvatar from "./avatar-1.png";
import { CircularProgress } from '@mui/material';

// Map JSON string names to actual MUI Icon Components
const ICON_MAP: Record<string, React.ComponentType<any>> = {
  DashboardIcon: DashboardIcon,
  BusinessIcon: BusinessIcon,
  ProjectsIcon: ProjectsIcon,
  AnalyticsIcon: AnalyticsIcon,
  SettingsIcon: SettingsIcon,
  PeopleIcon: PeopleIcon,
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [systemTime, setSystemTime] = useState("");
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [menuItems,setmenuItems]=useState<any | null>(null);

  // Authentication check & live clock
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/");
      return;
    }

    console.log(getLoggedInUser())

    const user = getLoggedInUser()

    setCurrentUser(getLoggedInUser());
    if (user.role){
      if(user.role == 1){
        setmenuItems(adminMenu)
      }
      else{
         setmenuItems(role2)
      }

    }
    setCheckingAuth(false);

    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setSystemTime(now.toLocaleString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [router]);

  const handleLogout = () => {
    logoutMock();
    router.push("/");
  };

  // Determine header page title based on active path
const getPageTitle = () => {
  if (menuItems.length === 0) {
    return "Loading";
  }

  const currentItem = menuItems.find(
    (item: any) => item.path === pathname
  );

  return currentItem ? currentItem.label : "Enterprise Portal";
};

  if (checkingAuth || !currentUser) {
    return (
      <Box className="flex h-screen w-full items-center justify-center bg-slate-50">
        <Box className="animate-pulse-soft flex flex-col items-center gap-4">
          <Logo width={120} showText={false} />
          <Typography variant="body2" color="textSecondary" className="font-medium">
            Initializing secure workspace...
          </Typography>
        </Box>
      </Box>
    );
  }

  // Sidebar Inner Content Component
  const sidebarContent = (
    <Box className="flex flex-col h-full bg-white relative">
      {/* Sidebar Header Logo */}
      <Box 
        className={`p-5 border-b border-slate-100 flex items-center ${
          isCollapsed ? "justify-center" : "justify-between"
        }`}
      >
        <Logo 
          showText={!isCollapsed} 
          orientation={isCollapsed ? "vertical" : "horizontal"} 
          width={isCollapsed ? 35 : 140}
          height={isCollapsed ? 35 : 35}
        />
               {/* Collapse Desktop Minimize Toggle Button */}
      <Box className="hidden md:flex justify-end p-2 border-t border-slate-50">
        <IconButton 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-slate-400 hover:text-primary hover:bg-primary-light"
          size="small"
        >
          {isCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </IconButton>
      </Box>
      </Box>


      {menuItems.length === 0 ? (
        <Box className="flex items-center justify-center h-[300px]">
          <Box className="flex flex-col items-center gap-3">
            <CircularProgress size={36} color="primary" />
            <Typography variant="body2" color="textSecondary" className="font-medium">
              Loading menu items...
            </Typography>
          </Box>
        </Box>
      ) : (
      <Box className="flex-1 p-3 flex flex-col gap-1.5 overflow-y-auto">
        {menuItems.map((item:any) => {
          const IconComponent = ICON_MAP[item.icon] || DashboardIcon;
          const isActive = pathname === item.path;

          const buttonNode = (
            <Button
              component={Link}
              href={item.path}
              onClick={() => setMobileOpen(false)}
              fullWidth
              variant={isActive ? "contained" : "text"}
              color="primary"
              startIcon={<IconComponent />}
              className={`py-3 rounded-lg text-sm font-medium transition-all ${
                isCollapsed ? "justify-center min-w-0 px-0" : "justify-start px-4"
              } ${
                isActive 
                  ? "bg-primary text-white shadow-md shadow-primary/15" 
                  : "text-slate-600 hover:bg-orange-50 hover:text-primary"
              }`}
              style={{
                // Custom styles override to handle collapsed state icon positioning
                paddingLeft: isCollapsed ? 0 : undefined,
                paddingRight: isCollapsed ? 0 : undefined,
              }}
              // When collapsed, the startIcon prop is customized or hidden via CSS class selectors. 
              // To center the icon properly, we hide text when collapsed.
            >
              {!isCollapsed && <span className="ml-1">{item.label}</span>}
            </Button>
          );

          return isCollapsed ? (
            <Tooltip key={item.id} title={item.label} placement="right" arrow>
              <Box>{buttonNode}</Box>
            </Tooltip>
          ) : (
            <React.Fragment key={item.id}>{buttonNode}</React.Fragment>
          );
        })}
      </Box>
      )}

     

      {/* Sidebar Footer User Widget */}
      <Box className="p-4 border-t border-slate-100 bg-slate-50/50">
        <Box className={`flex items-center gap-3 ${isCollapsed ? "justify-center" : "mb-4"}`}>
          {isCollapsed ? (
            <Tooltip title={`${currentUser.name} (${currentUser.role_name})`} placement="right" arrow>
              {/* <Avatar className="bg-primary-light text-primary font-bold border border-primary/20 text-xs w-9 h-9"
               src={UserAvatar}
              /> */}
              <Avatar alt="Remy Sharp" src={UserAvatar.src} />
        
            </Tooltip>
          ) : (
            <>
              <Avatar className="bg-primary-light text-primary font-bold border border-primary/20 text-sm w-9 h-9" src={UserAvatar.src} />
              <Box className="flex flex-col min-w-0">
                <Typography variant="body2" className="font-bold text-slate-800 truncate">
                  {currentUser.name}
                </Typography>
                <Typography className="text-[10px] text-slate-500 truncate font-medium">
                  {currentUser.role_name}
                </Typography>
              </Box>
            </>
          )}
        </Box>
        
        {!isCollapsed ? (
          <Button
            onClick={handleLogout}
            fullWidth
            variant="outlined"
            color="error"
            startIcon={<LogoutIcon fontSize="small" />}
            className="border-slate-200 text-slate-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 py-2 rounded-lg font-bold text-xs"
          >
            Log Out
          </Button>
        ) : (
          <Box className="flex justify-center mt-2">
            <Tooltip title="Log Out" placement="right" arrow>
              <IconButton 
                onClick={handleLogout}
                size="small"
                className="text-red-500 hover:bg-red-50 hover:text-red-600 border border-transparent hover:border-red-200"
              >
                <LogoutIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </Box>
    </Box>
  );

  return (
    <Box className="flex min-h-screen w-screen bg-slate-50/50 overflow-hidden relative">
      
      {/* 1. Backdrop Overlay for Mobile Sidebar */}
      {mobileOpen && (
        <Box 
          onClick={() => setMobileOpen(false)}
          className="md:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-90 transition-opacity"
        />
      )}

      {/* 2. Desktop Sidebar Container */}
      <aside 
        style={{ width: isCollapsed ? "76px" : "260px" }}
        className="hidden md:flex flex-col h-screen sticky top-0 border-r border-slate-200 z-100 transition-all duration-300 ease-in-out"
      >
        {sidebarContent}
      </aside>

      {/* 3. Mobile Sidebar Drawer */}
      <aside 
        className={`md:hidden w-[260px] fixed top-0 bottom-0 left-0 border-r border-slate-200 z-100 bg-white
          transition-transform duration-300 ease-in-out ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {sidebarContent}
      </aside>

      {/* 4. Main Page Body Container */}
      <Box className="flex-1 flex flex-col h-screen overflow-y-auto min-w-0">
        
        {/* Persistent Top Header */}
        <header className="h-[72px] bg-white border-b border-slate-200/80 flex items-center justify-between px-6 md:px-8 sticky top-0 z-80">
          <Box className="flex items-center gap-4">
            <IconButton
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden border border-slate-200 text-slate-700 p-2 rounded-lg"
              aria-label="Toggle mobile sidebar menu"
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" className="font-extrabold text-slate-800 text-lg md:text-xl capitalize">
              {getPageTitle()}
            </Typography>
          </Box>

          <Box className="flex items-center gap-4 md:gap-5">
            {/* Live Clock */}
            <Box className="hidden md:flex items-center gap-2 bg-slate-50 px-3.5 py-1.5 rounded-lg border border-slate-100 text-xs font-semibold text-slate-600">
              <ClockIcon fontSize="inherit" className="text-slate-400" />
              <span>{systemTime || "Loading time..."}</span>
            </Box>

            {/* Notifications */}
            <IconButton className="border border-slate-200 text-slate-500 w-10 h-10 hover:text-primary hover:border-primary hover:bg-primary-light" aria-label="Notifications center">
              <Badge badgeContent={3} color="primary" slotProps={{ badge: { className: "border-2 border-white" } }}>
                <NotificationsIcon fontSize="small" />
              </Badge>
            </IconButton>
          </Box>
        </header>

        {/* Content Container */}
        <Box className="flex-1 overflow-y-auto">
          {children}
        </Box>
      </Box>
      
      {/* Hide default MUI start icon margin when collapsed using CSS */}
      <style jsx global>{`
        .MuiButton-startIcon {
          margin-right: ${isCollapsed ? "0px !important" : "8px !important"};
          margin-left: ${isCollapsed ? "0px !important" : "-4px !important"};
        }
      `}</style>
    </Box>
  );
}
