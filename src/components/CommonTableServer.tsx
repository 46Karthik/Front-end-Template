"use client";

import React from "react";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  Button,
  IconButton,
  CircularProgress,
  Tooltip,
  Pagination,
  Chip,
} from "@mui/material";
import {
  Search as SearchIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Phone as PhoneIcon,
  WhatsApp as WhatsAppIcon,
  ContactPage as ContactIcon,
  TableRows as TableRowsIcon,
} from "@mui/icons-material";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ColumnDef {
  Header: string;       // Column display label
  accessKey: string;    // Key to access row data
  Dateformat?: string;  // Optional date format hint (e.g. 'DD/MMM/YYYY HH:mm')
  render?: (value: unknown, row: Record<string, unknown>) => React.ReactNode; // Custom cell renderer
}

export interface CommonTableServerProps {
  columns: ColumnDef[];
  data: Record<string, unknown>[];
  isLoading?: boolean;

  // Pagination
  page: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  handleChangePage: (newPage: number) => void;

  // Search
  search?: string;
  setSearch?: (val: string) => void;
  OnSearchBlur?: () => void;

  // Totals Display
  IsTotalRecords?: boolean;
  totalRecords?: number;
  totalrecordTittle?: string;

  // Action Button Visibility Flags
  ISAddButtonHide?: boolean;
  ISAddButtonDisable?: boolean;
  ISEditHide?: boolean;
  ISEditDisable?: boolean;
  ISDeleteHide?: boolean;
  ISDeleteDisable?: boolean;
  ISCheckboxHide?: boolean;
  IsView?: boolean;

  // Handlers
  onAdd?: () => void;
  onEdit?: (row: Record<string, unknown>) => void;
  onDelete?: (row: Record<string, unknown>) => void;
  onView?: (row: Record<string, unknown>) => void;
  onCall?: (row: Record<string, unknown>) => void;
  onWhatsapp?: (row: Record<string, unknown>) => void;
  onContact?: (row: Record<string, unknown>) => void;
}

// ─── Date Formatter Helper ─────────────────────────────────────────────────────

function formatDate(value: unknown, format: string): string {
  if (!value) return "—";
  const date = new Date(value as string);
  if (isNaN(date.getTime())) return String(value);

  const pad = (n: number) => String(n).padStart(2, "0");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const dd = pad(date.getDate());
  const mmm = months[date.getMonth()];
  const yyyy = date.getFullYear();
  const hh = pad(date.getHours());
  const min = pad(date.getMinutes());

  return format
    .replace("DD", dd)
    .replace("MMM", mmm)
    .replace("YYYY", String(yyyy))
    .replace("HH", hh)
    .replace("mm", min);
}

// ─── CommonTableServer Component ───────────────────────────────────────────────

export default function CommonTableServer({
  columns,
  data,
  isLoading = false,
  page,
  totalPages,
  totalCount,
  pageSize,
  handleChangePage,
  search = "",
  setSearch,
  OnSearchBlur,
  IsTotalRecords = false,
  totalRecords = 0,
  totalrecordTittle = "Total Records",
  ISAddButtonHide = false,
  ISAddButtonDisable = false,
  ISEditHide = false,
  ISEditDisable = false,
  ISDeleteHide = false,
  ISDeleteDisable = false,
  IsView = true,
  onAdd,
  onEdit,
  onDelete,
  onView,
  onCall,
  onWhatsapp,
  onContact,
}: CommonTableServerProps) {

  // Calculate if any action column is visible
  const hasActions = !ISEditHide || !ISDeleteHide || IsView || !!onCall || !!onWhatsapp || !!onContact;

  return (
    <Box className="flex flex-col gap-4 w-full">
      
      {/* ─── Toolbar: Search + Add Button + Total Records ─── */}
      <Box className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        
        {/* Left: Search */}
        <Box className="flex-1 max-w-[400px]">
          {setSearch && (
            <TextField
              size="small"
              placeholder="Search records..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onBlur={OnSearchBlur}
              onKeyDown={(e) => e.key === "Enter" && OnSearchBlur?.()}
              fullWidth
              variant="outlined"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" className="text-slate-400" />
                    </InputAdornment>
                  ),
                },
              }}
            />
          )}
        </Box>

        {/* Right: Total Records + Add Button */}
        <Box className="flex items-center gap-3">
          {IsTotalRecords && (
            <Box className="flex items-center gap-1.5 bg-primary-light text-primary rounded-lg px-3 py-1.5 border border-primary/15">
              <TableRowsIcon fontSize="small" />
              <Typography className="text-xs font-bold">
                {totalrecordTittle}: {totalRecords.toLocaleString()}
              </Typography>
            </Box>
          )}

          {!ISAddButtonHide && (
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              disabled={ISAddButtonDisable}
              onClick={onAdd}
              className="bg-primary hover:bg-primary-hover text-white font-bold shadow-md shadow-primary/15 text-sm px-4 py-2"
            >
              Add New
            </Button>
          )}
        </Box>
      </Box>

      {/* ─── Table Container ─── */}
      <Box className="border border-slate-200/80 rounded-xl overflow-hidden bg-white shadow-sm">
        {isLoading ? (
          <Box className="flex items-center justify-center h-[300px]">
            <Box className="flex flex-col items-center gap-3">
              <CircularProgress size={36} color="primary" />
              <Typography variant="body2" color="textSecondary" className="font-medium">
                Loading records...
              </Typography>
            </Box>
          </Box>
        ) : (
          <Box className="overflow-x-auto w-full">
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  {columns.map((col) => (
                    <th
                      key={col.accessKey}
                      className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap"
                    >
                      {col.Header}
                    </th>
                  ))}
                  {hasActions && (
                    <th className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider text-right">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                  <tr>
                    <td
                      colSpan={columns.length + (hasActions ? 1 : 0)}
                      className="text-center py-16"
                    >
                      <Box className="flex flex-col items-center gap-2">
                        <TableRowsIcon className="text-slate-200 text-5xl" />
                        <Typography variant="body2" className="text-slate-400 font-medium">
                          No records found
                        </Typography>
                      </Box>
                    </td>
                  </tr>
                ) : (
                  data.map((row, rowIdx) => (
                    <tr
                      key={rowIdx}
                      className="border-b border-slate-100 last:border-0 hover:bg-slate-50/60 transition-colors"
                    >
                      {columns.map((col) => {
                        const rawValue = row[col.accessKey];
                        let displayValue: React.ReactNode;

                        if (col.render) {
                          displayValue = col.render(rawValue, row);
                        } else if (col.Dateformat) {
                          displayValue = formatDate(rawValue, col.Dateformat);
                        } else {
                          displayValue = rawValue != null ? String(rawValue) : "—";
                        }

                        return (
                          <td
                            key={col.accessKey}
                            className="px-5 py-4 text-sm text-slate-700 font-medium whitespace-nowrap"
                          >
                            {displayValue}
                          </td>
                        );
                      })}

                      {/* Action Buttons Column */}
                      {hasActions && (
                        <td className="px-5 py-4 text-right">
                          <Box className="flex items-center justify-end gap-1">
                            {!IsView && onView && (
                              <Tooltip title="View" arrow>
                                <IconButton
                                  size="small"
                                  onClick={() => onView(row)}
                                  className="text-slate-500 hover:text-primary hover:bg-primary-light"
                                >
                                  <ViewIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )}

                            {!ISEditHide && onEdit && (
                              <Tooltip title="Edit" arrow>
                                <span>
                                  <IconButton
                                    size="small"
                                    onClick={() => onEdit(row)}
                                    disabled={ISEditDisable}
                                    className="text-slate-500 hover:text-primary hover:bg-primary-light"
                                  >
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                </span>
                              </Tooltip>
                            )}

                            {!ISDeleteHide && onDelete && (
                              <Tooltip title="Delete" arrow>
                                <span>
                                  <IconButton
                                    size="small"
                                    onClick={() => onDelete(row)}
                                    disabled={ISDeleteDisable}
                                    className="text-red-400 hover:text-red-600 hover:bg-red-50"
                                  >
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </span>
                              </Tooltip>
                            )}

                            {/* {onCall && (
                              <Tooltip title="Call" arrow>
                                <IconButton
                                  size="small"
                                  onClick={() => onCall(row)}
                                  className="text-slate-500 hover:text-emerald-600 hover:bg-emerald-50"
                                >
                                  <PhoneIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )}

                            {onWhatsapp && (
                              <Tooltip title="WhatsApp" arrow>
                                <IconButton
                                  size="small"
                                  onClick={() => onWhatsapp(row)}
                                  className="text-slate-500 hover:text-emerald-600 hover:bg-emerald-50"
                                >
                                  <WhatsAppIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )}

                            {onContact && (
                              <Tooltip title="Contact" arrow>
                                <IconButton
                                  size="small"
                                  onClick={() => onContact(row)}
                                  className="text-slate-500 hover:text-blue-600 hover:bg-blue-50"
                                >
                                  <ContactIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )} */}
                          </Box>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </Box>
        )}
      </Box>

      {/* ─── Footer Pagination ─── */}
      {!isLoading && totalPages > 1 && (
        <Box className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          <Typography variant="caption" className="text-slate-500 font-medium">
            Showing{" "}
            <span className="font-bold text-slate-700">
              {Math.min((page - 1) * pageSize + 1, totalCount)}
            </span>{" "}
            –{" "}
            <span className="font-bold text-slate-700">
              {Math.min(page * pageSize, totalCount)}
            </span>{" "}
            of{" "}
            <span className="font-bold text-slate-700">{totalCount}</span> records
          </Typography>

          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, newPage) => handleChangePage(newPage)}
            color="primary"
            shape="rounded"
            size="small"
          />
        </Box>
      )}
    </Box>
  );
}
