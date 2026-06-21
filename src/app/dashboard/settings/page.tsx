"use client";

import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
} from "@mui/material";

export default function SettingsPage() {
  const [profileName, setProfileName] = useState("Alexander Mercer");
  const [profileEmail, setProfileEmail] = useState("admin@svic.com");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [systemAlerts, setSystemAlerts] = useState(true);

  const handleSave = () => {
    alert("System Settings updated successfully!");
  };

  return (
    <Box className="p-6 md:p-8 flex flex-col gap-6 md:gap-8 max-w-[900px] w-full mx-auto animate-fade-in">
      <Box className="flex flex-col gap-1.5">
        <Typography variant="h5" className="font-extrabold text-slate-900 leading-tight">
          System Settings
        </Typography>
        <Typography variant="body2" color="textSecondary" className="font-medium">
          Manage your system administrator profile and dashboard preferences
        </Typography>
      </Box>

      <Card className="border border-slate-200/80">
        <CardContent className="p-6 md:p-8 flex flex-col gap-6">
          
          {/* Section 1: Profile Settings */}
          <Box className="flex flex-col gap-4">
            <Typography variant="subtitle2" className="font-bold text-slate-900">
              Profile Configuration
            </Typography>
            <Box className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField
                label="Full Name"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                variant="outlined"
                fullWidth
              />
              <TextField
                label="Email Address"
                value={profileEmail}
                onChange={(e) => setProfileEmail(e.target.value)}
                variant="outlined"
                fullWidth
                disabled
              />
            </Box>
          </Box>

          <Divider className="border-slate-100" />

          {/* Section 2: Notifications */}
          <Box className="flex flex-col gap-4">
            <Typography variant="subtitle2" className="font-bold text-slate-900">
              System Notifications
            </Typography>
            <Box className="flex flex-col gap-2">
              <FormControlLabel
                control={
                  <Switch
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                    color="primary"
                  />
                }
                label={
                  <Box>
                    <Typography className="text-sm font-semibold text-slate-800">Email Notifications</Typography>
                    <Typography className="text-[11px] text-slate-500 font-medium">Receive weekly operations digests on group entities</Typography>
                  </Box>
                }
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={systemAlerts}
                    onChange={(e) => setSystemAlerts(e.target.checked)}
                    color="primary"
                  />
                }
                label={
                  <Box>
                    <Typography className="text-sm font-semibold text-slate-800">System Telemetry Alerts</Typography>
                    <Typography className="text-[11px] text-slate-500 font-medium">Get notified of high-priority grid telemetry operations immediately</Typography>
                  </Box>
                }
              />
            </Box>
          </Box>

          <Divider className="border-slate-100" />

          {/* Save Button */}
          <Box className="flex justify-end">
            <Button
              variant="contained"
              onClick={handleSave}
              className="bg-primary hover:bg-primary-hover text-white py-2.5 px-6 font-bold shadow-lg shadow-primary/20"
            >
              Save Configuration
            </Button>
          </Box>

        </CardContent>
      </Card>
    </Box>
  );
}
