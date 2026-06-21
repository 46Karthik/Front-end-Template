"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Alert,
  IconButton,
  InputAdornment,
  CircularProgress,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
} from "@mui/icons-material";
import Logo from "@/components/Logo";
import {isAuthenticated } from "@/lib/auth";
import axiosServices from "@/lib/axios";
import toast, { Toaster } from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      router.push("/dashboard");
    } else {
      setCheckingAuth(false);
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    if (email == "" || password == "") {
      setError("Email or Password field cannot be empty.");
      toast.error("Email or Password field cannot be empty.");
      return;
    }

   
    const request_body ={
      email: email,
      password: password
    }

    axiosServices.post(`/login/`, request_body)
    .then(response => {
      console.log(response.data)
      setLoading(false);
      if (response.data.status == 2) {
        toast.success(response.data.message);
        console.log(response)
        // localStorage.setItem('mobile_token', response.data.token);
        localStorage.setItem('UserData', JSON.stringify(response.data.data));
     
      setLoading(false);
        router.push("/dashboard");
      } else {

       console.log(response)
      }
    })
    .catch(error => {
      toast.error(error.message);
      setLoading(false);
      setError(error.message);
    });
  };

  if (checkingAuth) {
    return (
      <Box className="flex min-h-screen w-full items-center justify-center bg-slate-50">
        <Box className="animate-pulse-soft flex flex-col items-center gap-4">
          <Logo width={120} showText={false} />
          <Typography variant="body2" color="textSecondary" className="font-medium">
            Verifying secure session...
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box className="animate-fade-in relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-50/50 py-12 px-4">
      {/* Background gradient blobs for design depth */}
      <Box className="absolute -top-[10%] -right-[5%] h-[500px] w-[500px] rounded-full bg-radial from-primary/8 to-transparent blur-3xl z-1" />
      <Box className="absolute -bottom-[15%] -left-[5%] h-[600px] w-[600px] rounded-full bg-radial from-primary/6 to-transparent blur-3xl z-1" />

      <Box className="relative w-full max-w-[440px] z-10">
        <Paper
          elevation={0}
          className="flex flex-col items-center border border-slate-200/80 p-8 md:p-10 shadow-premium"
        >
          {/* Brand Logo */}
          <Box className="mb-6">
            <Logo width={130} />
          </Box>

          {/* Heading */}
          <Box className="text-center mb-8">
            <Typography variant="h5" component="h2" className="font-bold text-slate-900 mb-1">
              Welcome Back
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Access the SVIC Group enterprise management system
            </Typography>
          </Box>

          {/* Login Form */}
          <form className="w-full flex flex-col gap-5" onSubmit={handleSubmit}>
            {/* Error Notification */}
            {error && (
              <Alert 
                severity="error" 
                variant="outlined" 
                className="w-full bg-red-50/40 border-red-200 text-red-700 rounded-lg text-sm"
              >
                {error}
              </Alert>
            )}

            {/* Email Field */}
            <Box className="flex flex-col gap-2">
              <Typography variant="caption" className="font-semibold text-slate-700">
                Corporate Email
              </Typography>
              <TextField
                type="email"
                placeholder="e.g. admin@svic.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                fullWidth
                variant="outlined"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email className="text-slate-400" fontSize="small" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Box>

            {/* Password Field */}
            <Box className="flex flex-col gap-2">
              <Typography variant="caption" className="font-semibold text-slate-700">
                Password
              </Typography>
              <TextField
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                fullWidth
                variant="outlined"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock className="text-slate-400" fontSize="small" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          disabled={loading}
                          edge="end"
                          aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Box>

            {/* Autofill Demo Credentials */}
            {/* <Box className="rounded-lg border border-dashed border-orange-200 bg-primary-light p-4 text-orange-950 flex flex-col gap-2 text-xs">
              <Box className="flex justify-between items-center">
                <span><span>Demo Account:</span> admin@svic.com</span>
              </Box>
              <Box className="flex justify-between items-center">
                <span><span>Demo Password:</span> admin123</span>
                <Button
                  size="small"
                  variant="contained"
                  onClick={handleFillDemo}
                  disabled={loading}
                  className="bg-primary hover:bg-primary-hover text-white text-[10px] px-2 py-0.5 min-w-0 font-bold"
                >
                  Autofill
                </Button>
              </Box>
            </Box> */}

            {/* Submit Button */}
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              disabled={loading}
              className="py-3 mt-2 text-white font-bold bg-primary hover:bg-primary-hover shadow-lg shadow-primary/20"
            >
              {loading ? (
                <Box className="flex items-center gap-2">
                  <CircularProgress size={20} color="inherit" />
                  <span>Authenticating...</span>
                </Box>
              ) : (
                <span>Sign In</span>
              )}
            </Button>
          </form>

          {/* Footer Copyright */}
          <Typography className="text-center text-xs text-slate-500 mt-8">
            © {new Date().getFullYear()} SVIC Group. All rights reserved.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
