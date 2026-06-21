"use client";

import React from "react";
import {
  Box,
  Card,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  Avatar,
} from "@mui/material";
import { ArrowForward as ArrowForwardIcon } from "@mui/icons-material";

export default function EntitiesPage() {
  return (
    <Box className="p-6 md:p-8 flex flex-col gap-6 md:gap-8 max-w-[1400px] w-full mx-auto">
      <Card className="border border-slate-200/80 p-6">
        <Box className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
          <Box>
            <Typography variant="subtitle1" className="font-bold text-slate-900 leading-tight">
              Group Entities Overview
            </Typography>
            <Typography variant="caption" color="textSecondary" className="font-medium text-xs">
              Operational status and quarterly revenue sharing statistics
            </Typography>
          </Box>
          <Button
            variant="text"
            color="primary"
            endIcon={<ArrowForwardIcon fontSize="small" />}
            className="font-bold text-sm text-primary hover:text-primary-hover self-start sm:self-auto"
          >
            Manage Sub-companies
          </Button>
        </Box>

        <TableContainer component={Paper} elevation={0} className="border border-slate-200/80 rounded-lg">
          <Table className="min-w-[650px] text-left">
            <TableHead className="bg-slate-50">
              <TableRow>
                <TableCell className="font-bold text-slate-500 uppercase tracking-wider text-[11px] py-4">Entity Name</TableCell>
                <TableCell className="font-bold text-slate-500 uppercase tracking-wider text-[11px] py-4">Industrial Sector</TableCell>
                <TableCell className="font-bold text-slate-500 uppercase tracking-wider text-[11px] py-4">Active Projects</TableCell>
                <TableCell className="font-bold text-slate-500 uppercase tracking-wider text-[11px] py-4">Revenue Share</TableCell>
                <TableCell className="font-bold text-slate-500 uppercase tracking-wider text-[11px] py-4">Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow className="hover:bg-slate-50/50">
                <TableCell className="py-4">
                  <Box className="flex items-center gap-3">
                    <Avatar className="bg-primary-light text-primary font-extrabold rounded-lg text-xs w-8 h-8">IS</Avatar>
                    <Box>
                      <Typography className="text-sm font-bold text-slate-800">SVIC Industrial Solutions</Typography>
                      <Typography className="text-[11px] text-slate-400 font-medium">Est. 2018</Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell className="text-sm text-slate-700 font-medium">Precision Manufacturing</TableCell>
                <TableCell className="text-sm text-slate-700 font-medium">18 Projects</TableCell>
                <TableCell className="text-sm font-bold text-slate-800">$18.4M</TableCell>
                <TableCell>
                  <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold border bg-emerald-50 text-emerald-600 border-emerald-100">
                    Active
                  </span>
                </TableCell>
              </TableRow>

              <TableRow className="hover:bg-slate-50/50">
                <TableCell className="py-4">
                  <Box className="flex items-center gap-3">
                    <Avatar className="bg-primary-light text-primary font-extrabold rounded-lg text-xs w-8 h-8">EP</Avatar>
                    <Box>
                      <Typography className="text-sm font-bold text-slate-800">SVIC Energy & Power</Typography>
                      <Typography className="text-[11px] text-slate-400 font-medium">Est. 2020</Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell className="text-sm text-slate-700 font-medium">Renewable Energy & Grids</TableCell>
                <TableCell className="text-sm text-slate-700 font-medium">12 Projects</TableCell>
                <TableCell className="text-sm font-bold text-slate-800">$12.1M</TableCell>
                <TableCell>
                  <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold border bg-emerald-50 text-emerald-600 border-emerald-100">
                    Active
                  </span>
                </TableCell>
              </TableRow>

              <TableRow className="hover:bg-slate-50/50">
                <TableCell className="py-4">
                  <Box className="flex items-center gap-3">
                    <Avatar className="bg-primary-light text-primary font-extrabold rounded-lg text-xs w-8 h-8">IN</Avatar>
                    <Box>
                      <Typography className="text-sm font-bold text-slate-800">SVIC Infrastructure</Typography>
                      <Typography className="text-[11px] text-slate-400 font-medium">Est. 2019</Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell className="text-sm text-slate-700 font-medium">Heavy Engineering & Construction</TableCell>
                <TableCell className="text-sm text-slate-700 font-medium">14 Projects</TableCell>
                <TableCell className="text-sm font-bold text-slate-800">$8.3M</TableCell>
                <TableCell>
                  <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold border bg-emerald-50 text-emerald-600 border-emerald-100">
                    Active
                  </span>
                </TableCell>
              </TableRow>

              <TableRow className="hover:bg-slate-50/50">
                <TableCell className="py-4">
                  <Box className="flex items-center gap-3">
                    <Avatar className="bg-primary-light text-primary font-extrabold rounded-lg text-xs w-8 h-8">TE</Avatar>
                    <Box>
                      <Typography className="text-sm font-bold text-slate-800">SVIC Technologies</Typography>
                      <Typography className="text-[11px] text-slate-400 font-medium">Est. 2021</Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell className="text-sm text-slate-700 font-medium">Enterprise IoT & Software</TableCell>
                <TableCell className="text-sm text-slate-700 font-medium">4 Projects</TableCell>
                <TableCell className="text-sm font-bold text-slate-800">$4.0M</TableCell>
                <TableCell>
                  <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold border bg-emerald-50 text-emerald-600 border-emerald-100">
                    Active
                  </span>
                </TableCell>
              </TableRow>

              <TableRow className="hover:bg-slate-50/50">
                <TableCell className="py-4">
                  <Box className="flex items-center gap-3">
                    <Avatar className="bg-amber-50 text-amber-600 border border-amber-100 font-extrabold rounded-lg text-xs w-8 h-8">LS</Avatar>
                    <Box>
                      <Typography className="text-sm font-bold text-slate-800">SVIC Logistics & Supply</Typography>
                      <Typography className="text-[11px] text-slate-400 font-medium">Est. 2026</Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell className="text-sm text-slate-700 font-medium">Cold-Chain Logistics & Transit</TableCell>
                <TableCell className="text-sm text-slate-700 font-medium">0 Projects</TableCell>
                <TableCell className="text-sm font-bold text-slate-800">$0.0M</TableCell>
                <TableCell>
                  <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold border bg-amber-50 text-amber-600 border-amber-100">
                    Pending Board Approval
                  </span>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
}
