"use client";

import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Chip,
  Avatar,
} from "@mui/material";
import {
  Speed as SpeedIcon,
  Timeline as TimelineIcon,
  CheckCircleOutlined as CheckIcon,
} from "@mui/icons-material";

const PROJECTS = [
  {
    id: 1,
    name: "Solar Farms Synchronization Phase II",
    company: "SVIC Energy & Power",
    avatar: "EP",
    progress: 85,
    status: "Active",
    statusColor: "success",
    timeline: "Jan 2026 - Aug 2026",
    metric: "20MW Capacity Synchronized",
  },
  {
    id: 2,
    name: "Precision Wind Turbine Assemblers",
    company: "SVIC Industrial Solutions",
    avatar: "IS",
    progress: 60,
    status: "Active",
    statusColor: "success",
    timeline: "Mar 2026 - Dec 2026",
    metric: "12/20 Turbines Fabricated",
  },
  {
    id: 3,
    name: "East-Port Smart Warehouses",
    company: "SVIC Infrastructure",
    avatar: "IN",
    progress: 45,
    status: "Active",
    statusColor: "success",
    timeline: "Feb 2026 - Feb 2027",
    metric: "Foundation & Framing Completed",
  },
  {
    id: 4,
    name: "Enterprise IoT Telemetry Integration",
    company: "SVIC Technologies",
    avatar: "TE",
    progress: 92,
    status: "Testing",
    statusColor: "warning",
    timeline: "Nov 2025 - Jul 2026",
    metric: "Release Candidate 2 Deployed",
  },
  {
    id: 5,
    name: "Cold-Chain Fleet Optimization",
    company: "SVIC Logistics & Supply",
    avatar: "LS",
    progress: 10,
    status: "Planning",
    statusColor: "default",
    timeline: "Jun 2026 - Apr 2027",
    metric: "Route Planning Audited",
  },
];

export default function ProjectsPage() {
  return (
    <Box className="p-6 md:p-8 flex flex-col gap-6 md:gap-8 max-w-[1400px] w-full mx-auto">
      <Box className="flex flex-col gap-1.5">
        <Typography variant="h5" className="font-extrabold text-slate-900 leading-tight">
          Active Corporate Projects
        </Typography>
        <Typography variant="body2" color="textSecondary" className="font-medium">
          Monitor timelines, completion percentage, and active developments across the group
        </Typography>
      </Box>

      {/* Projects Grid — Tailwind CSS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project) => (
          <Card key={project.id} className="border border-slate-200/80 hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
              
              {/* Header */}
              <Box className="flex justify-between items-start gap-4 mb-4">
                <Box className="flex items-center gap-3">
                  <Avatar className="bg-primary-light text-primary font-bold rounded-lg text-xs w-9 h-9">
                    {project.avatar}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2" className="font-bold text-slate-800 line-clamp-1">
                      {project.name}
                    </Typography>
                    <Typography className="text-[11px] text-slate-500 font-medium">
                      {project.company}
                    </Typography>
                  </Box>
                </Box>
                <Chip
                  label={project.status}
                  size="small"
                  color={project.statusColor as "success" | "warning" | "default"}
                  variant="outlined"
                  className="font-bold text-[10px]"
                />
              </Box>

              {/* Progress Bar */}
              <Box className="my-5">
                <Box className="flex justify-between items-center mb-1.5">
                  <Typography className="text-xs text-slate-600 font-semibold flex items-center gap-1">
                    <SpeedIcon fontSize="inherit" className="text-slate-400" />
                    Completion Progress
                  </Typography>
                  <Typography className="text-xs font-bold text-primary">
                    {project.progress}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={project.progress}
                  className="h-2 rounded-full bg-slate-100"
                  sx={{ "& .MuiLinearProgress-bar": { borderRadius: 5 } }}
                />
              </Box>

              {/* Footer Details */}
              <Box className="flex justify-between items-center pt-4 border-t border-slate-100 text-xs gap-4">
                <span className="flex items-center gap-1.5">
                  <TimelineIcon fontSize="inherit" className="text-slate-400 text-sm" />
                  <span className="text-[11px] text-slate-500 font-medium truncate">{project.timeline}</span>
                </span>
                <span className="flex items-center gap-1 text-primary truncate max-w-[200px]">
                  <CheckIcon fontSize="inherit" className="text-[14px]" />
                  <span className="text-[11px] font-bold truncate">{project.metric}</span>
                </span>
              </Box>
            </CardContent>
          </Card>
        ))}
      </div>
    </Box>
  );
}
