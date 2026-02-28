"use client";

import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DeleteStudyProgramDialog,
  StudyProgramDialog,
  StudyProgramFilters,
  StudyProgramManagementHeader,
  StudyProgramsTable,
  useStudyProgramManagement,
} from "@/features/study-programs";

function StudyProgramsContent() {
  const {
    filters,
    studyPrograms,
    pagination,
    studyProgramsLoading,
    facultyOptions,
    facultyOptionsLoading,
    educationalProgramOptions,
    educationalProgramOptionsLoading,
    dialog,
    deleteDialog,
    deleteStudyProgram,
    handleDeleteStudyProgram,
    handleSubmit,
    createStudyProgramLoading,
    updateStudyProgramLoading,
    deleteStudyProgramLoading,
  } = useStudyProgramManagement();

  return (
    <div className="space-y-6">
      <StudyProgramManagementHeader onAddStudyProgram={dialog.openAdd} />
      <StudyProgramFilters
        search={filters.search}
        facultyId={filters.facultyId}
        facultyOptions={facultyOptions}
        isLoadingFaculties={facultyOptionsLoading}
        onSearchChange={filters.setSearch}
        onFacultyChange={filters.setFacultyId}
      />
      <StudyProgramsTable
        data={studyPrograms || []}
        facultyOptions={facultyOptions}
        isLoading={studyProgramsLoading}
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
        onDelete={deleteStudyProgram}
      />
      <StudyProgramDialog
        isOpen={dialog.isOpen}
        mode={dialog.mode}
        selectedStudyProgram={dialog.selectedStudyProgram}
        onClose={dialog.close}
        onSubmit={handleSubmit}
        isLoading={createStudyProgramLoading || updateStudyProgramLoading}
        facultyOptions={facultyOptions}
        isLoadingFaculties={facultyOptionsLoading}
        educationalProgramOptions={educationalProgramOptions}
        isLoadingEducationalPrograms={educationalProgramOptionsLoading}
      />
      <DeleteStudyProgramDialog
        studyProgram={deleteDialog.selectedStudyProgram}
        isOpen={deleteDialog.isOpen}
        isLoading={deleteStudyProgramLoading}
        onClose={deleteDialog.close}
        onConfirm={() => {
          if (deleteDialog.selectedStudyProgram) {
            handleDeleteStudyProgram(deleteDialog.selectedStudyProgram.id);
          }
        }}
      />
    </div>
  );
}

function StudyProgramsLoading() {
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

export default function StudyProgramsPage() {
  return (
    <Suspense fallback={<StudyProgramsLoading />}>
      <StudyProgramsContent />
    </Suspense>
  );
}
