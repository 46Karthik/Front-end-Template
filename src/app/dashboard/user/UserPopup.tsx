"use client";

import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Grid,
  IconButton,
  Typography,
  Switch,
  FormControlLabel,
  Avatar,
  Box,
  InputAdornment,
} from "@mui/material";
import {
  Close as CloseIcon,
  PersonOutlined as PersonOutlineIcon,
  MailOutlined as MailOutlineIcon,
  PhoneIphone as PhoneIphoneIcon,
  LockOutlined as LockOutlinedIcon,
  BadgeOutlined as BadgeOutlinedIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
} from "@mui/icons-material";

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  roles: any[];
  initialData?: any;
  loading?: boolean;
  title?: string;
};

const defaultForm = {
  username: "",
  email: "",
  password: "",
  phone: "",
  role_id: "",
  is_active: 2,
};

// Shared "soft" look for every text field: rounded, filled, no harsh outline.
const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#F7F8FA",
    transition: "background-color 0.2s ease, box-shadow 0.2s ease",
    "& fieldset": {
      borderColor: "transparent",
    },
    "&:hover fieldset": {
      borderColor: "transparent",
    },
    "&.Mui-focused": {
      backgroundColor: "#FFFFFF",
      boxShadow: "0 0 0 2px rgba(79,70,229,0.35)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "transparent",
    },
  },
};

// Static label rendered above the field instead of MUI's floating label.
// Floating labels sit half-on/half-off the filled background and get visually
// clipped when the field has no border to "notch" around — this avoids that
// entirely and keeps every label fully legible regardless of value/focus state.
function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <Typography
      sx={{
        fontSize: "0.78rem",
        fontWeight: 600,
        color: "text.secondary",
        mb: 0.5,
      }}
    >
      {children}
    </Typography>
  );
}

export default function UserPopup({
  open,
  onClose,
  onSubmit,
  roles,
  initialData,
  loading = false,
  title,
}: Props) {
  const [form, setForm] = useState<any>(defaultForm);
  const [errors, setErrors] = useState<any>({});
  const [Isedit, setIsedit] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (open) {
      if (initialData) {
        setIsedit(true);
        setForm({
          username: initialData.name || "",
          email: initialData.email || "",
          password: initialData.password,
          phone: initialData.phone || "",
          role_id: initialData.role || "",
          is_active:
            initialData.is_active !== undefined
              ? initialData.is_active
              : 2,
        });
      } else {
        setIsedit(false);
        setForm(defaultForm);
      }

      setErrors({});
      setShowPassword(false);

    }
  }, [open, initialData]);

  const handleChange = (field: string, value: any) => {
    setForm((prev: any) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev: any) => ({
      ...prev,
      [field]: "",
    }));
  };

  const validate = () => {
    const newErrors: any = {};

    if (!form.username?.trim()) newErrors.username = "Username is required";

    if (!form.email?.trim()) newErrors.email = "Email is required";

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Invalid email";
    }

    if (!form.phone?.trim()) newErrors.phone = "Phone is required";

    if (form.phone && !/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Enter valid 10 digit mobile number";
    }

    if (!initialData && !form.password?.trim()) {
      newErrors.password = "Password is required";
    }

    if (!form.role_id) {
      newErrors.role_id = "Role is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const payload = {
      username: form.username,
      email: form.email,
      password: form.password,
      phone: form.phone,
      role_id: Number(form.role_id),
      is_active: Number(form.is_active),
    };

    onSubmit(payload);
  };

  // Toggle reflects is_active: 2 = Active (on), 1 = Inactive (off)
  const isActive = Number(form.is_active) === 2;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            borderRadius: "20px",
            overflow: "hidden",
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 3,
          pt: 3,
          pb: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Avatar
            sx={{
              bgcolor: "rgba(79,70,229,0.1)",
              color: "#4F46E5",
              width: 40,
              height: 40,
            }}
          >
            <PersonOutlineIcon fontSize="small" />
          </Avatar>

          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: "1.05rem", lineHeight: 1.2 }}>
              {title || (initialData ? "Update User" : "Create User")}
            </Typography>
            <Typography sx={{ fontSize: "0.8rem", color: "text.secondary" }}>
              {initialData
                ? "Edit the details below and save your changes"
                : "Fill in the details to add a new user"}
            </Typography>
          </Box>
        </Box>

        <IconButton
          onClick={onClose}
          size="small"
          sx={{
            bgcolor: "#F1F2F4",
            "&:hover": { bgcolor: "#E5E7EB" },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ px: 3, py: 2.5 }}>
        <Grid container spacing={2.25}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel>Username</FieldLabel>
            <TextField
              fullWidth
              placeholder="e.g. johndoe"
              value={form.username}
              onChange={(e) => handleChange("username", e.target.value)}
              error={!!errors.username}
              helperText={errors.username}
              disabled={Isedit}
              sx={fieldSx}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlineIcon fontSize="small" sx={{ color: "text.secondary" }} />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel>Phone Number</FieldLabel>
            <TextField
              fullWidth
              placeholder="10 digit mobile number"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              error={!!errors.phone}
              helperText={errors.phone}
              sx={fieldSx}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneIphoneIcon fontSize="small" sx={{ color: "text.secondary" }} />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <FieldLabel>Email</FieldLabel>
            <TextField
              fullWidth
              placeholder="name@company.com"
              value={form.email}
              disabled={Isedit}
              onChange={(e) => handleChange("email", e.target.value)}
              error={!!errors.email}
              helperText={errors.email}
              sx={fieldSx}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <MailOutlineIcon fontSize="small" sx={{ color: "text.secondary" }} />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Grid>


          

          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel>Password</FieldLabel>
            <TextField
              fullWidth
              type={showPassword ? "text" : "password"}
              placeholder={initialData ? "Leave blank to keep current" : "Create a password"}
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              error={!!errors.password}
              helperText={errors.password}
              sx={fieldSx}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon fontSize="small" sx={{ color: "text.secondary" }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? (
                          <VisibilityOffIcon fontSize="small" sx={{ color: "text.secondary" }} />
                        ) : (
                          <VisibilityIcon fontSize="small" sx={{ color: "text.secondary" }} />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel>Role</FieldLabel>
            <TextField
              select
              fullWidth
              value={form.role_id}
              onChange={(e) => handleChange("role_id", e.target.value)}
              error={!!errors.role_id}
              helperText={errors.role_id}
              sx={fieldSx}
              slotProps={{
                select: {
                  displayEmpty: true,
                },
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <BadgeOutlinedIcon fontSize="small" sx={{ color: "text.secondary" }} />
                    </InputAdornment>
                  ),
                },
              }}
            >
              <MenuItem value="" disabled>
                Select a role
              </MenuItem>
              {roles.map((role: any) => (
                <MenuItem key={role.id} value={role.id}>
                  {role.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderRadius: "12px",
                backgroundColor: "#F7F8FA",
                px: 2,
                py: 1.25,
              }}
            >
              <Box>
                <Typography sx={{ fontSize: "0.9rem", fontWeight: 600 }}>
                  Account status
                </Typography>
                <Typography sx={{ fontSize: "0.78rem", color: "text.secondary" }}>
                  {isActive
                    ? "User can sign in and access the system"
                    : "User is disabled and cannot sign in"}
                </Typography>
              </Box>

              <FormControlLabel
                sx={{ m: 0 }}
                labelPlacement="start"
                control={
                  <Switch
                    checked={isActive}
                    onChange={(e) =>
                      handleChange("is_active", e.target.checked ? 2 : 1)
                    }
                    color="primary"
                  />
                }
                label={
                  <Typography
                    sx={{
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: isActive ? "#4F46E5" : "text.secondary",
                      mr: 1,
                    }}
                  >
                    {isActive ? "Active" : "Inactive"}
                  </Typography>
                }
              />
            </Box>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2.5, gap: 1 }}>
        <Button
          variant="outlined"
          onClick={onClose}
          sx={{
            borderRadius: "10px",
            borderColor: "#E5E7EB",
            color: "text.primary",
            textTransform: "none",
            px: 2.5,
            "&:hover": { borderColor: "#D1D5DB", backgroundColor: "#F9FAFB" },
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={loading}
          sx={{
            borderRadius: "10px",
            textTransform: "none",
            px: 3,
            backgroundColor: "#4F46E5",
            boxShadow: "none",
            "&:hover": { backgroundColor: "#4338CA", boxShadow: "none" },
          }}
        >
          {loading ? "Saving..." : initialData ? "Update User" : "Create User"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}