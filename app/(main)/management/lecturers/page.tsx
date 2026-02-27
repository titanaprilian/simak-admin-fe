"use client";

import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DeleteLecturerDialog,
  LecturerDialog,
  LecturerFilters,
  LecturerManagementHeader,
  LecturersTable,
  useLecturerManagement,
} from "@/features/lecturers";

function LecturersContent() {
  const {
    filters,
    lecturers,
    pagination,
    lecturersLoading,
    studyProgramOptions,
    studyProgramOptionsLoading,
    dialog,
    deleteDialog,
    deleteLecturer,
    handleDeleteLecturer,
    handleSubmit,
    createLecturerLoading,
    updateLecturerLoading,
    deleteLecturerLoading,
    roleScope,
  } = useLecturerManagement();

  return (
    <div className="space-y-6">
      <LecturerManagementHeader onAddLecturer={dialog.openAdd} />
      <LecturerFilters
        search={filters.search}
        studyProgramId={filters.studyProgramId}
        studyProgramOptions={studyProgramOptions}
        isLoadingStudyPrograms={studyProgramOptionsLoading}
        onSearchChange={filters.setSearch}
        onStudyProgramChange={filters.setStudyProgramId}
      />
      <LecturersTable
        data={lecturers || []}
        studyProgramOptions={studyProgramOptions}
        isLoading={lecturersLoading}
        page={pagination?.page || 1}
        limit={pagination?.limit || 10}
        total={pagination?.total || 0}
        onPageChange={filters.setPage}
        onLimitChange={filters.setLimit}
        onView={dialog.openView}
        onEdit={dialog.openEdit}
        onDelete={deleteLecturer}
      />
      <LecturerDialog
        isOpen={dialog.isOpen}
        mode={dialog.mode}
        selectedLecturer={dialog.selectedLecturer}
        onClose={dialog.close}
        onSubmit={handleSubmit}
        isLoading={createLecturerLoading || updateLecturerLoading}
        studyProgramOptions={studyProgramOptions}
        createStudyProgramOptions={roleScope.formStudyProgramOptions}
        isLoadingStudyPrograms={studyProgramOptionsLoading}
        isLoadingCreateStudyPrograms={roleScope.formStudyProgramOptionsLoading}
        facultyOptions={roleScope.facultyOptions}
        isLoadingFaculties={roleScope.facultyOptionsLoading}
        selectedFacultyId={roleScope.selectedFacultyId}
        onFacultyChange={roleScope.setSelectedFacultyId}
        isSuperAdmin={roleScope.isSuperAdmin}
        isStudyProgramAdmin={roleScope.isStudyProgramAdmin}
        scopedStudyProgramId={roleScope.scopedStudyProgramId}
      />
      <DeleteLecturerDialog
        lecturer={deleteDialog.selectedLecturer}
        isOpen={deleteDialog.isOpen}
        isLoading={deleteLecturerLoading}
        onClose={deleteDialog.close}
        onConfirm={() => {
          if (deleteDialog.selectedLecturer) {
            handleDeleteLecturer(deleteDialog.selectedLecturer.id);
          }
        }}
      />
    </div>
  );
}

function LecturersLoading() {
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

export default function LecturersPage() {
  return (
    <Suspense fallback={<LecturersLoading />}>
      <LecturersContent />
    </Suspense>
  );
}
