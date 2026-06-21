"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Box, Card, CardContent, Typography } from "@mui/material";
import CommonTableServer, { ColumnDef } from "@/components/CommonTableServer";
import axiosServices from "@/lib/axios";
import { Chip } from "@mui/material";
import UserPopup from "./UserPopup";
import toast, { Toaster } from 'react-hot-toast';

// ─── Column Definitions ───────────────────────────────────────────────────────
// Add, remove or reorder columns here — no other changes needed in the component.

const COLUMNS: ColumnDef[] = [
  { Header: "Role", accessKey: "role_name" },
  { Header: "User Name",     accessKey: "name" },
  { Header: "Email",         accessKey: "email" },
  { Header: "Status",     accessKey: "is_active" 
    , render: (value: unknown, row: Record<string, unknown>) => {
      if (value == 2) {
        return <Chip label="Active" color="success" size="small" />
      } else {
        return <Chip label="Inactive" color="error" size="small" />
      }
    }

  },
  {
    Header:     "Created At",
    accessKey:  "created_at",
    Dateformat: "DD/MMM/YYYY HH:mm",
  },
];

const PAGE_SIZE = 10;

// ─── CustomerList Page ────────────────────────────────────────────────────────

export default function UserListPage() {
  const router = useRouter();

  const [tableData,    setTableData]    = useState<Record<string, unknown>[]>([]);
  const [searchQuery,  setSearchQuery]  = useState("");
  const [page,         setPage]         = useState(1);
  const [totalPages,   setTotalPages]   = useState(1);
  const [totalCount,   setTotalCount]   = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const [isLoading,    setIsLoading]    = useState(false);
  const [error,        setError]        = useState<string | null>(null);


const [open, setOpen] = useState(false);
const [selectedUser, setSelectedUser] = useState<any>(null);

const [roles, setRoles] = useState<any[]>([
  {
    "id": 1,
    "name": "Super Admin"
  },
  {
    "id": 2,
    "name": "Lab Assistant"
  },
  {
    "id": 3,
    "name": "Lab Incharge"
  }
]);

  // ─── Fetch using axiosServices ──────────────────────────────────────────────

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await axiosServices.get("profile/", {
        params: {
          page,
          page_size: PAGE_SIZE,
          ...(searchQuery ? { search: searchQuery } : {}),
        },
      });

      const json = res.data;
      console.log(json)

      // Handle API returning a plain "No data found" string
      if (json === "No data found" || json?.detail === "No data found") {
        setTableData([]);
        setTotalPages(0);
        setTotalCount(0);
        setTotalRecords(0);
        return;
      }

      const results: Record<string, unknown>[] = json?.results ? json?.results.data : [];
      const count: number = json?.count ?? json.count ?? 0;

      console.log(results)
      console.log(count)

      setTableData(results);
      setTotalPages(Math.ceil(count / PAGE_SIZE));
      setTotalCount(count);
      setTotalRecords(count);
    } catch (err: unknown) {
      const message =
        typeof err === "object" && err !== null && "message" in err
          ? String((err as { message: string }).message)
          : "Failed to load customer records.";
      // console.error("Error fetching customers:", err);
      setError(message);
      setTableData([]);
      setTotalPages(0);
      setTotalCount(0);
    } finally {
      setIsLoading(false);
    }
  }, [page, searchQuery]);

  // Re-fetch when page changes
  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  // ─── Action Handlers ────────────────────────────────────────────────────────

  const handleChangePage = (newPage: number) => setPage(newPage);

  const handleSearchBlur = () => {
    setPage(1);   // Reset to first page on new search
    fetchData();
  };

  // const handleAdd  = () => router.push("/dashboard/customers/new");

  // const handleEdit = (row: Record<string, unknown>) => {
  //   if (row.customer_id != null) {
  //     router.push(`/dashboard/customers/${row.customer_id}/edit`);
  //   }
  // };

  const handleView = (row: Record<string, unknown>) => {
    if (row.customer_id) {
      router.push(`/dashboard/customers/${row.customer_id}`);
    }
  };


  const handleUpdateUser = async (payload: any) => {
    console.log(selectedUser,"selectedUser")
    console.log(payload)
      axiosServices.put(`/profile/${selectedUser.id}/`, payload)
    .then(response => {
      console.log(response.data)
      toast.success("User updated successfully");
      setOpen(false);
      fetchData();
    })
    .catch((response) => {
      console.log(response)
      toast.error(response.message);
    });
};



const handleAddUser = async (payload: any) => {
  axiosServices.post("/register/", payload)
    .then(response => {
      console.log(response.data)
      toast.success("User created successfully");
      setOpen(false);
      fetchData();
    })
    .catch((response) => {
      console.log(response)
      toast.error(response.message);
    });

  // setOpen(false);

  // getUsers();
};

const handleAdd = () => {
  setSelectedUser(null);
  setOpen(true);
};

const handleEdit = (row: any) => {
  setSelectedUser(row);
  setOpen(true);
};
  // ─── Render ─────────────────────────────────────────────────────────────────

  return (
    <Box className="p-6 md:p-8 flex flex-col gap-6 max-w-[1400px] w-full mx-auto">


      <UserPopup
        open={open}
        onClose={() => setOpen(false)}
        roles={roles}
        initialData={selectedUser}
        title={
          selectedUser
            ? "Update User"
            : "Create User"
        }
        onSubmit={(data:any) => {
          if (selectedUser) {
            handleUpdateUser(data);
          } else {
            handleAddUser(data);
          }
        }}
      />

      {/* Page Header */}
      <Box className="flex flex-col gap-1.5">
        <Typography variant="h5" className="font-extrabold text-slate-900 leading-tight">
          User List
        </Typography>
        <Typography variant="body2" color="textSecondary" className="font-medium">
          Manage and browse all User records fetched from the API
        </Typography>
      </Box>

      {/* Error Banner */}
      {error && (
        <Box className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-2">
          <Typography className="text-red-700 text-sm font-medium">{error}</Typography>
        </Box>
      )}

      {/* Table Card */}
      <Card className="border border-slate-200/80 shadow-sm">
        <CardContent className="p-6">
          <CommonTableServer
            /* Data */
            columns={COLUMNS}
            data={tableData}
            isLoading={isLoading}

            /* Pagination */
            page={page}
            totalPages={totalPages}
            totalCount={totalCount}
            pageSize={PAGE_SIZE}
            handleChangePage={handleChangePage}

            /* Search */
            search={searchQuery}
            setSearch={setSearchQuery}
            OnSearchBlur={handleSearchBlur}

            /* Totals */
            IsTotalRecords={true}
            totalrecordTittle="Total Customers"
            totalRecords={totalRecords}

            /* Visibility Flags */
            ISAddButtonHide={false}
            ISEditHide={false}
            ISDeleteHide={true}
            ISCheckboxHide={true}
            IsView={true}

            /* Handlers */
            onAdd={handleAdd}
            onEdit={handleEdit}
            onView={handleView}
            // onCall={handleCall}
            // onWhatsapp={handleWhatsapp}
            // onContact={handleContact}
          />
        </CardContent>
      </Card>
    </Box>
  );
}
