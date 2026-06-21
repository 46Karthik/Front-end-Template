"use client";

import React, { useState } from "react";
import {
  Box,
  Card,
  Typography,
} from "@mui/material";
import {
  ShowChart as ChartIcon,
  Timeline as TimelineIcon,
  MonetizationOn as MoneyIcon,
} from "@mui/icons-material";

// Performance data
const CHART_DATA = [
  { month: "Jan", revenue: 2.8, income: 1.1, x: 50, yRev: 220, yInc: 240 },
  { month: "Feb", revenue: 3.5, income: 1.4, x: 130, yRev: 190, yInc: 220 },
  { month: "Mar", revenue: 3.1, income: 1.2, x: 210, yRev: 205, yInc: 230 },
  { month: "Apr", revenue: 4.8, x: 290, y: 130 }, // Simple values for simplified graph
  { month: "May", revenue: 5.6, x: 370, y: 95 },
  { month: "Jun", revenue: 6.2, x: 450, y: 70 },
];

export default function AnalyticsPage() {
  const [hoveredDataPoint, setHoveredDataPoint] = useState<number | null>(null);

  // Simplified coordinates
  const points = [
    { month: "Jan", revenue: 2.8, x: 50, y: 200 },
    { month: "Feb", revenue: 3.5, x: 130, y: 170 },
    { month: "Mar", revenue: 3.1, x: 210, y: 185 },
    { month: "Apr", revenue: 4.8, x: 290, y: 120 },
    { month: "May", revenue: 5.6, x: 370, y: 90 },
    { month: "Jun", revenue: 6.2, x: 450, y: 60 },
  ];

  const linePathD = points.reduce((acc, point, index) => {
    return acc + `${index === 0 ? "M" : "L"} ${point.x} ${point.y} `;
  }, "");

  const areaPathD = `${linePathD} L ${points[points.length - 1].x} 240 L ${points[0].x} 240 Z`;

  return (
    <Box className="p-6 md:p-8 flex flex-col gap-6 md:gap-8 max-w-[1400px] w-full mx-auto">
      <Box className="flex flex-col gap-1.5">
        <Typography variant="h5" className="font-extrabold text-slate-900 leading-tight">
          Financial & Revenue Analytics
        </Typography>
        <Typography variant="body2" color="textSecondary" className="font-medium">
          Comprehensive quarterly reporting and revenue developments across corporate divisions
        </Typography>
      </Box>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Graph Card */}
        <div className="lg:col-span-2">
          <Card className="border border-slate-200/80 p-6 flex flex-col h-[400px]">
            <Box className="flex justify-between items-center mb-6">
              <Box>
                <Typography variant="subtitle2" className="font-bold text-slate-900 leading-tight">
                  Revenue Performance
                </Typography>
                <Typography variant="caption" color="textSecondary" className="font-medium text-[11px]">
                  Current year monthly revenue development (in Millions USD)
                </Typography>
              </Box>
              <Box className="text-[10px] font-bold px-2 py-0.5 rounded bg-primary-light text-primary">
                2026 FY
              </Box>
            </Box>

            <Box className="flex-1 w-full relative">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 500 250">
                <defs>
                  <linearGradient id="chart-gradient-analytics" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff5e13" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#ff5e13" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid Lines */}
                <line x1="40" y1="60" x2="480" y2="60" stroke="#f1f5f9" strokeDasharray="4 4" strokeWidth="1.5" />
                <line x1="40" y1="120" x2="480" y2="120" stroke="#f1f5f9" strokeDasharray="4 4" strokeWidth="1.5" />
                <line x1="40" y1="180" x2="480" y2="180" stroke="#f1f5f9" strokeDasharray="4 4" strokeWidth="1.5" />
                <line x1="40" y1="240" x2="480" y2="240" stroke="#e2e8f0" strokeWidth="1.5" />

                {/* Y Axis Numbers */}
                <text x="30" y="64" textAnchor="end" className="fill-slate-400 text-[10px] font-semibold">$6M</text>
                <text x="30" y="124" textAnchor="end" className="fill-slate-400 text-[10px] font-semibold">$4M</text>
                <text x="30" y="184" textAnchor="end" className="fill-slate-400 text-[10px] font-semibold">$2M</text>
                <text x="30" y="244" textAnchor="end" className="fill-slate-400 text-[10px] font-semibold">$0M</text>

                {/* Area Gradient */}
                <path d={areaPathD} fill="url(#chart-gradient-analytics)" />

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

                {/* Coordinates */}
                {points.map((point, index) => (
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
                      y="256"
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
        </div>

        {/* Side Performance Statistics Card */}
        <div className="lg:col-span-1">
          <Card className="border border-slate-200/80 p-6 flex flex-col h-[400px]">
            <Typography variant="subtitle2" className="font-bold text-slate-900 leading-tight mb-5">
              Performance Statistics
            </Typography>

            <Box className="flex-1 flex flex-col justify-around">
              <Box className="flex items-center gap-4">
                <Box className="w-12 h-12 bg-primary-light text-primary rounded-xl flex items-center justify-center">
                  <ChartIcon />
                </Box>
                <Box>
                  <Typography className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Avg. Monthly Rev</Typography>
                  <Typography variant="h6" className="font-extrabold text-slate-800">$4.35M</Typography>
                </Box>
              </Box>

              <Box className="flex items-center gap-4">
                <Box className="w-12 h-12 bg-primary-light text-primary rounded-xl flex items-center justify-center">
                  <TimelineIcon />
                </Box>
                <Box>
                  <Typography className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Compounded Growth</Typography>
                  <Typography variant="h6" className="font-extrabold text-slate-800">+14.2% YoY</Typography>
                </Box>
              </Box>

              <Box className="flex items-center gap-4">
                <Box className="w-12 h-12 bg-primary-light text-primary rounded-xl flex items-center justify-center">
                  <MoneyIcon />
                </Box>
                <Box>
                  <Typography className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Forecast Q3 Revenue</Typography>
                  <Typography variant="h6" className="font-extrabold text-slate-800">$18.2M</Typography>
                </Box>
              </Box>
            </Box>
          </Card>
        </div>
      </div>
    </Box>
  );
}
