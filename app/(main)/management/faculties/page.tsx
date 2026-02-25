"use client";

import { Suspense } from "react";
import {
  FacultyFilters,
  FacultyManagementHeader,
  useFacultyManagement,
  FacultiesTable,
  FacultyDialog,
  DeleteFacultyDialog,
} from "@/features/faculties";
import { useFacultyPermissions } from "@/features/rbac";
import { Skeleton } from "@/components/ui/skeleton";

function FacultiesContent() {
  const {
    filters,
    faculties,
    pagination,
    facultiesLoading,
    deleteFaculty,
    handleDeleteFaculty,
    dialog,
    deleteDialog,
    handleSubmit,
    createFacultyLoading,
    updateFacultyLoading,
    deleteFacultyLoading,
  } = useFacultyManagement();

  const permissions = useFacultyPermissions();

  return (
    <div className="space-y-6">
      <FacultyManagementHeader
        onAddFaculty={dialog.openAdd}
        canCreate={permissions.canCreate}
      />
      <FacultyFilters
        search={filters.search}
        onSearchChange={filters.setSearch}
      />
      <FacultiesTable
        data={faculties || []}
        isLoading={facultiesLoading}
        page={pagination?.page || 1}
        limit={pagination?.limit || 10}
        total={pagination?.total || 0}
        sortBy={filters.sortBy}
        sortOrder={filters.sortOrder}
        onPageChange={filters.setPage}
        onLimitChange={filters.setLimit}
        onSortChange={filters.setSortBy}
        onView={dialog.openView}
        onEdit={dialog.openEdit}
        onDelete={deleteFaculty}
        permissions={permissions}
      />
      <FacultyDialog
        isOpen={dialog.isOpen}
        mode={dialog.mode}
        selectedFaculty={dialog.selectedFaculty}
        onClose={dialog.close}
        onSubmit={handleSubmit}
        isLoading={createFacultyLoading || updateFacultyLoading}
      />
      <DeleteFacultyDialog
        faculty={deleteDialog.selectedFaculty}
        isOpen={deleteDialog.isOpen}
        isLoading={deleteFacultyLoading}
        onClose={deleteDialog.close}
        onConfirm={() => {
          if (deleteDialog.selectedFaculty) {
            handleDeleteFaculty(deleteDialog.selectedFaculty.id);
          }
        }}
      />
    </div>
  );
}

function FacultiesLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-14 w-[300px]" />
        <Skeleton className="h-10 w-[120px]" />
      </div>
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-[400px] w-full" />
    </div>
  );
}

export default function FacultiesPage() {
  return (
    <Suspense fallback={<FacultiesLoading />}>
      <FacultiesContent />
    </Suspense>
  );
}
