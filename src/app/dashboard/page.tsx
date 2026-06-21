"use client";

import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
} from "@mui/material";
import {
  AttachMoney as MoneyIcon,
  Business as BusinessIcon,
  FolderOpen as ProjectsIcon,
  Bolt as BoltIcon,
} from "@mui/icons-material";

// Performance data for custom SVG chart
const CHART_DATA = [
  { month: "Jan", revenue: 2.8, x: 50, y: 220 },
  { month: "Feb", revenue: 3.5, x: 130, y: 190 },
  { month: "Mar", revenue: 3.1, x: 210, y: 205 },
  { month: "Apr", revenue: 4.8, x: 290, y: 130 },
  { month: "May", revenue: 5.6, x: 370, y: 95 },
  { month: "Jun", revenue: 6.2, x: 450, y: 70 },
];

export default function OverviewPage() {
  const [hoveredDataPoint, setHoveredDataPoint] = useState<number | null>(null);

  // Helper to generate coordinates for custom SVG chart
  const linePathD = CHART_DATA.reduce((acc, point, index) => {
    return acc + `${index === 0 ? "M" : "L"} ${point.x} ${point.y} `;
  }, "");

  const areaPathD = `${linePathD} L ${CHART_DATA[CHART_DATA.length - 1].x} 250 L ${CHART_DATA[0].x} 250 Z`;

  return (
    <Box className="p-6 md:p-8 flex flex-col gap-6 md:gap-8 max-w-[1400px] w-full mx-auto">
      
      {/* 1. Metrics Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Revenue */}
        <Card className="relative overflow-hidden group hover:-translate-y-0.5 hover:shadow-lg border border-slate-200/80 transition-all duration-300 before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-1 before:bg-primary before:scale-x-0 hover:before:scale-x-100 before:transition-transform before:duration-300 before:origin-left">
          <CardContent className="p-6">
            <Box className="flex justify-between items-center mb-3">
              <Typography variant="caption" className="font-bold text-slate-500 uppercase tracking-wider text-[11px]">
                Total Group Revenue
              </Typography>
              <Box className="w-10 h-10 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                <MoneyIcon fontSize="small" />
              </Box>
            </Box>
            <Typography variant="h4" className="font-extrabold text-slate-900 mb-1 text-2xl md:text-3xl">
              $42.8M
            </Typography>
            <Box className="flex items-center gap-1 text-xs font-bold">
              <Typography variant="caption" className="text-emerald-600 font-bold flex items-center">
                ↑ 12.4%
              </Typography>
              <Typography variant="caption" className="text-slate-500 font-normal">
                vs last quarter
              </Typography>
            </Box>
          </CardContent>
        </Card>

        {/* Card 2: Entities */}
        <Card className="relative overflow-hidden group hover:-translate-y-0.5 hover:shadow-lg border border-slate-200/80 transition-all duration-300 before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-1 before:bg-primary before:scale-x-0 hover:before:scale-x-100 before:transition-transform before:duration-300 before:origin-left">
          <CardContent className="p-6">
            <Box className="flex justify-between items-center mb-3">
              <Typography variant="caption" className="font-bold text-slate-500 uppercase tracking-wider text-[11px]">
                Group Companies
              </Typography>
              <Box className="w-10 h-10 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                <BusinessIcon fontSize="small" />
              </Box>
            </Box>
            <Typography variant="h4" className="font-extrabold text-slate-900 mb-1 text-2xl md:text-3xl">
              8 Entities
            </Typography>
            <Box className="flex items-center gap-1 text-xs font-bold">
              <Typography variant="caption" className="text-emerald-600 font-bold flex items-center">
                +1 Pending
              </Typography>
              <Typography variant="caption" className="text-slate-500 font-normal">
                under review
              </Typography>
            </Box>
          </CardContent>
        </Card>

        {/* Card 3: Projects */}
        <Card className="relative overflow-hidden group hover:-translate-y-0.5 hover:shadow-lg border border-slate-200/80 transition-all duration-300 before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-1 before:bg-primary before:scale-x-0 hover:before:scale-x-100 before:transition-transform before:duration-300 before:origin-left">
          <CardContent className="p-6">
            <Box className="flex justify-between items-center mb-3">
              <Typography variant="caption" className="font-bold text-slate-500 uppercase tracking-wider text-[11px]">
                Active Projects
              </Typography>
              <Box className="w-10 h-10 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                <ProjectsIcon fontSize="small" />
              </Box>
            </Box>
            <Typography variant="h4" className="font-extrabold text-slate-900 mb-1 text-2xl md:text-3xl">
              48 Projects
            </Typography>
            <Box className="flex items-center gap-1 text-xs font-bold">
              <Typography variant="caption" className="text-emerald-600 font-bold flex items-center">
                ↑ 5.3%
              </Typography>
              <Typography variant="caption" className="text-slate-500 font-normal">
                efficiency rate
              </Typography>
            </Box>
          </CardContent>
        </Card>

        {/* Card 4: Energy */}
        <Card className="relative overflow-hidden group hover:-translate-y-0.5 hover:shadow-lg border border-slate-200/80 transition-all duration-300 before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-1 before:bg-primary before:scale-x-0 hover:before:scale-x-100 before:transition-transform before:duration-300 before:origin-left">
          <CardContent className="p-6">
            <Box className="flex justify-between items-center mb-3">
              <Typography variant="caption" className="font-bold text-slate-500 uppercase tracking-wider text-[11px]">
                Power Grid Output
              </Typography>
              <Box className="w-10 h-10 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                <BoltIcon fontSize="small" />
              </Box>
            </Box>
            <Typography variant="h4" className="font-extrabold text-slate-900 mb-1 text-2xl md:text-3xl">
              230,400 MWh
            </Typography>
            <Box className="flex items-center gap-1 text-xs font-bold">
              <Typography variant="caption" className="text-emerald-600 font-bold flex items-center">
                ↑ 8.2%
              </Typography>
              <Typography variant="caption" className="text-slate-500 font-normal">
                clean energy mix
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </section>

      {/* 2. Visualizations and Operations Feed */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue Performance Graph Card */}
        <Card className="lg:col-span-2 border border-slate-200/80 p-6 flex flex-col">
          <Box className="flex justify-between items-center mb-6">
            <Box>
              <Typography variant="subtitle1" className="font-bold text-slate-900 leading-tight">
                Revenue Performance
              </Typography>
              <Typography variant="caption" color="textSecondary" className="font-medium text-xs">
                Current year monthly revenue development (in Millions USD)
              </Typography>
            </Box>
            <Box className="text-[11px] font-bold px-2 py-1 rounded bg-primary-light text-primary">
              2026 FY
            </Box>
          </Box>

          <Box className="h-[280px] w-full relative">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 270">
              <defs>
                <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff5e13" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#ff5e13" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid Lines */}
              <line x1="40" y1="70" x2="480" y2="70" stroke="#f1f5f9" strokeDasharray="4 4" strokeWidth="1.5" />
              <line x1="40" y1="130" x2="480" y2="130" stroke="#f1f5f9" strokeDasharray="4 4" strokeWidth="1.5" />
              <line x1="40" y1="190" x2="480" y2="190" stroke="#f1f5f9" strokeDasharray="4 4" strokeWidth="1.5" />
              <line x1="40" y1="250" x2="480" y2="250" stroke="#e2e8f0" strokeWidth="1.5" />

              {/* Y Axis Numbers */}
              <text x="30" y="74" textAnchor="end" className="fill-slate-400 text-[10px] font-semibold">$6M</text>
              <text x="30" y="134" textAnchor="end" className="fill-slate-400 text-[10px] font-semibold">$4M</text>
              <text x="30" y="194" textAnchor="end" className="fill-slate-400 text-[10px] font-semibold">$2M</text>
              <text x="30" y="254" textAnchor="end" className="fill-slate-400 text-[10px] font-semibold">$0M</text>

              {/* Area Gradient under curve */}
              <path d={areaPathD} fill="url(#chart-gradient)" />

              {/* Line Curve */}
              <path
                d={linePathD}
                stroke="#ff5e13"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                filter="drop-shadow(0 4px 6px rgba(255, 94, 19, 0.15))"
              />

              {/* Circle Nodes & Hover Tooltips */}
              {CHART_DATA.map((point, index) => (
                <g key={point.month}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={hoveredDataPoint === index ? 7.5 : 5}
                    fill="#ff5e13"
                    stroke="#ffffff"
                    strokeWidth="2"
                    className="cursor-pointer transition-all duration-150"
                    onMouseEnter={() => setHoveredDataPoint(index)}
                    onMouseLeave={() => setHoveredDataPoint(null)}
                  />
                  <text
                    x={point.x}
                    y="266"
                    textAnchor="middle"
                    className={`text-[10px] ${
                      hoveredDataPoint === index ? "fill-primary font-bold" : "fill-slate-400 font-medium"
                    }`}
                  >
                    {point.month}
                  </text>

                  {hoveredDataPoint === index && (
                    <g>
                      <rect
                        x={point.x - 30}
                        y={point.y - 32}
                        width="60"
                        height="22"
                        rx="4"
                        fill="#0f172a"
                      />
                      <text
                        x={point.x}
                        y={point.y - 18}
                        textAnchor="middle"
                        fill="white"
                        fontSize="10"
                        fontWeight="bold"
                      >
                        ${point.revenue}M
                      </text>
                    </g>
                  )}
                </g>
              ))}
            </svg>
          </Box>
        </Card>

        {/* Activity Feed Card */}
        <Card className="border border-slate-200/80 p-6 flex flex-col">
          <Box className="mb-5">
            <Typography variant="subtitle1" className="font-bold text-slate-900 leading-tight">
              Operations Feed
            </Typography>
            <Typography variant="caption" color="textSecondary" className="font-medium text-xs">
              Live audit updates across group entities
            </Typography>
          </Box>

          <Box className="flex-1 flex flex-col gap-4 overflow-y-auto max-h-[280px]">
            <Box className="flex gap-3 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
              <Box className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
              <Box className="flex flex-col gap-1">
                <Typography className="text-xs text-slate-800 leading-relaxed font-medium">
                  <strong className="font-bold">SVIC Energy & Power</strong> successfully synchronized the new 20MW solar sub-station to the national grid.
                </Typography>
                <Typography className="text-[10px] text-slate-400 font-medium">14 minutes ago</Typography>
              </Box>
            </Box>

            <Box className="flex gap-3 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
              <Box className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
              <Box className="flex flex-col gap-1">
                <Typography className="text-xs text-slate-800 leading-relaxed font-medium">
                  <strong className="font-bold">SVIC Technologies</strong> deployed v4.1.2 IoT telemetry core updates to smart industrial assets.
                </Typography>
                <Typography className="text-[10px] text-slate-400 font-medium">1 hour ago</Typography>
              </Box>
            </Box>

            <Box className="flex gap-3 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
              <Box className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              <Box className="flex flex-col gap-1">
                <Typography className="text-xs text-slate-800 leading-relaxed font-medium">
                  <strong className="font-bold">SVIC Infrastructure</strong> finalized phase 1 structural concrete tests on the East-Port warehousing project.
                </Typography>
                <Typography className="text-[10px] text-slate-400 font-medium">3 hours ago</Typography>
              </Box>
            </Box>

            <Box className="flex gap-3 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
              <Box className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              <Box className="flex flex-col gap-1">
                <Typography className="text-xs text-slate-800 leading-relaxed font-medium">
                  <strong className="font-bold">Alexander Mercer</strong> updated configuration access controls on standard deployment nodes.
                </Typography>
                <Typography className="text-[10px] text-slate-400 font-medium">5 hours ago</Typography>
              </Box>
            </Box>
          </Box>
        </Card>
      </section>

    </Box>
  );
}
