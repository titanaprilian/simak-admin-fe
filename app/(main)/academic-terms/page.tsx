"use client";

import { Suspense } from "react";
import {
  AcademicTermFilters,
  AcademicTermManagementHeader,
  AcademicTermTable,
  AcademicTermDialog,
  DeleteAcademicTermDialog,
  useFetchAcademicTerms,
  useCreateAcademicTerm,
  useUpdateAcademicTerm,
  useDeleteAcademicTerm,
  useAcademicTermFilters,
  useAcademicTermDialog,
  useAcademicTermDeleteDialog,
  type AcademicTermFormData,
  type AcademicTerm,
} from "@/features/academic-term";
import { useFeaturePermissions } from "@/features/rbac";
import { Skeleton } from "@/components/ui/skeleton";

function AcademicTermsContent() {
  const filters = useAcademicTermFilters();
  const dialog = useAcademicTermDialog();
  const deleteDialog = useAcademicTermDeleteDialog();

  const academicTermsQuery = useFetchAcademicTerms({
    search: filters.debouncedSearch,
    isActive: filters.isActive,
    page: filters.page,
    limit: filters.limit,
  });

  const createMutation = useCreateAcademicTerm();
  const updateMutation = useUpdateAcademicTerm();
  const deleteMutation = useDeleteAcademicTerm();

  const permissions = useFeaturePermissions("academic_term_management");

  const handleSubmit = async (data: AcademicTermFormData) => {
    if (dialog.mode === "create") {
      await createMutation.mutateAsync({
        academicYear: data.academicYear,
        termType: data.termType,
        termOrder: data.termOrder,
        startDate: data.startDate,
        endDate: data.endDate,
        isActive: data.isActive,
      });
      dialog.close();
      filters.setPage(1);
    } else if (dialog.mode === "edit" && dialog.selectedAcademicTerm) {
      await updateMutation.mutateAsync({
        id: dialog.selectedAcademicTerm.id,
        data: {
          academicYear: data.academicYear,
          termType: data.termType,
          termOrder: data.termOrder,
          startDate: data.startDate,
          endDate: data.endDate,
          isActive: data.isActive,
        },
      });
      dialog.close();
    }
  };

  const handleDeleteAcademicTerm = async (id: string) => {
    await deleteMutation.mutateAsync(id);
    deleteDialog.close();
  };

  const pagination = academicTermsQuery.data?.pagination;

  return (
    <div className="space-y-6">
      <AcademicTermManagementHeader
        onAddAcademicTerm={dialog.openAdd}
        canCreate={permissions.canCreate}
      />
      <AcademicTermFilters
        search={filters.search}
        isActive={filters.isActive}
        onSearchChange={filters.setSearch}
        onIsActiveChange={filters.setIsActive}
        onReset={filters.resetFilters}
      />
      <AcademicTermTable
        data={academicTermsQuery.data?.data || []}
        isLoading={academicTermsQuery.isLoading}
        page={pagination?.page || 1}
        limit={pagination?.limit || 10}
        total={pagination?.total || 0}
        onPageChange={filters.setPage}
        onLimitChange={filters.setLimit}
        onView={dialog.openView}
        onEdit={dialog.openEdit}
        onDelete={(academicTerm: AcademicTerm) =>
          deleteDialog.openDelete(academicTerm)
        }
        permissions={permissions}
      />
      <AcademicTermDialog
        isOpen={dialog.isOpen}
        mode={dialog.mode}
        selectedAcademicTerm={dialog.selectedAcademicTerm}
        onClose={dialog.close}
        onSubmit={handleSubmit}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />
      <DeleteAcademicTermDialog
        isOpen={deleteDialog.isOpen}
        academicTerm={deleteDialog.selectedAcademicTerm}
        onClose={deleteDialog.close}
        onConfirm={() => {
          if (deleteDialog.selectedAcademicTerm) {
            handleDeleteAcademicTerm(deleteDialog.selectedAcademicTerm.id);
          }
        }}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}

function AcademicTermsLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-14 w-[300px]" />
        <Skeleton className="h-10 w-[200px]" />
      </div>
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-[400px] w-full" />
    </div>
  );
}

export default function AcademicTermsPage() {
  return (
    <Suspense fallback={<AcademicTermsLoading />}>
      <AcademicTermsContent />
    </Suspense>
  );
}
