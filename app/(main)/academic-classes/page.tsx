"use client";

import { Suspense } from "react";
import { toast } from "sonner";
import {
  AcademicClassFilters,
  AcademicClassManagementHeader,
  AcademicClassTable,
  AcademicClassDialog,
  AcademicClassBulkDialog,
  DeleteAcademicClassDialog,
  useFetchAcademicClasses,
  useCreateAcademicClass,
  useUpdateAcademicClass,
  useDeleteAcademicClass,
  useBulkCreateAcademicClasses,
  useFetchStudyProgramOptions,
  useAcademicClassFilters,
  useAcademicClassDialog,
  useAcademicClassDeleteDialog,
  useAcademicClassBulkDialog,
  type AcademicClassFormData,
  type AcademicClassBulkFormData,
  type AcademicClass,
} from "@/features/academic-class";
import { useFeaturePermissions } from "@/features/rbac";
import { Skeleton } from "@/components/ui/skeleton";

function AcademicClassesContent() {
  const filters = useAcademicClassFilters();
  const dialog = useAcademicClassDialog();
  const deleteDialog = useAcademicClassDeleteDialog();
  const bulkDialog = useAcademicClassBulkDialog();

  const studyProgramsQuery = useFetchStudyProgramOptions();

  const academicClassesQuery = useFetchAcademicClasses({
    search: filters.debouncedSearch,
    studyProgramId: filters.studyProgramId || undefined,
    yearSearch: filters.debouncedYearSearch || undefined,
    page: filters.page,
    limit: filters.limit,
  });

  const createMutation = useCreateAcademicClass();
  const updateMutation = useUpdateAcademicClass();
  const deleteMutation = useDeleteAcademicClass();
  const bulkMutation = useBulkCreateAcademicClasses();

  const permissions = useFeaturePermissions("academic_class_management");

  const handleSubmit = async (data: AcademicClassFormData) => {
    try {
      if (dialog.mode === "create") {
        await createMutation.mutateAsync({
          name: data.name,
          studyProgramId: data.studyProgramId,
          enrollmentYear: data.enrollmentYear,
          capacity: data.capacity,
          advisorLecturerId: data.advisorLecturerId,
        });
        dialog.close();
        filters.setPage(1);
      } else if (dialog.mode === "edit" && dialog.selectedAcademicClass) {
        await updateMutation.mutateAsync({
          id: dialog.selectedAcademicClass.id,
          data: {
            name: data.name,
            studyProgramId: data.studyProgramId,
            enrollmentYear: data.enrollmentYear,
            capacity: data.capacity,
            advisorLecturerId: data.advisorLecturerId,
          },
        });
        dialog.close();
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || "An error occurred");
    }
  };

  const handleBulkSubmit = async (data: AcademicClassBulkFormData) => {
    try {
      await bulkMutation.mutateAsync({
        studyProgramId: data.studyProgramId,
        enrollmentYear: data.enrollmentYear,
        totalClasses: data.totalClasses,
        capacity: data.capacity,
      });
      bulkDialog.close();
      filters.setPage(1);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || "An error occurred");
    }
  };

  const handleDeleteAcademicClass = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      deleteDialog.close();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || "An error occurred");
    }
  };

  const pagination = academicClassesQuery.data?.meta?.pagination;

  return (
    <div className="space-y-6">
      <AcademicClassManagementHeader
        onAddAcademicClass={dialog.openAdd}
        onBulkCreate={bulkDialog.open}
        canCreate={permissions.canCreate}
      />
      <AcademicClassFilters
        search={filters.search}
        studyProgramId={filters.studyProgramId}
        yearSearch={filters.yearSearch}
        studyPrograms={studyProgramsQuery.data}
        isLoadingStudyPrograms={studyProgramsQuery.isLoading}
        onSearchChange={filters.setSearch}
        onStudyProgramChange={filters.setStudyProgramId}
        onYearSearchChange={filters.setYearSearch}
      />
      <AcademicClassTable
        data={academicClassesQuery.data?.data || []}
        isLoading={academicClassesQuery.isLoading}
        page={pagination?.page || 1}
        limit={pagination?.limit || 10}
        total={pagination?.total || 0}
        onPageChange={filters.setPage}
        onLimitChange={filters.setLimit}
        onView={dialog.openView}
        onEdit={dialog.openEdit}
        onDelete={(academicClass: AcademicClass) => deleteDialog.openDelete(academicClass)}
        permissions={permissions}
      />
      <AcademicClassDialog
        isOpen={dialog.isOpen}
        mode={dialog.mode}
        selectedAcademicClass={dialog.selectedAcademicClass}
        onClose={dialog.close}
        onSubmit={handleSubmit}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />
      <DeleteAcademicClassDialog
        isOpen={deleteDialog.isOpen}
        academicClass={deleteDialog.selectedAcademicClass}
        onClose={deleteDialog.close}
        onConfirm={() => {
          if (deleteDialog.selectedAcademicClass) {
            handleDeleteAcademicClass(deleteDialog.selectedAcademicClass.id);
          }
        }}
        isLoading={deleteMutation.isPending}
      />
      <AcademicClassBulkDialog
        isOpen={bulkDialog.isOpen}
        onClose={bulkDialog.close}
        onSubmit={handleBulkSubmit}
        isLoading={bulkMutation.isPending}
      />
    </div>
  );
}

function AcademicClassesLoading() {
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

export default function AcademicClassesPage() {
  return (
    <Suspense fallback={<AcademicClassesLoading />}>
      <AcademicClassesContent />
    </Suspense>
  );
}
