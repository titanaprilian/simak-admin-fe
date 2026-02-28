"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useStudentFilters } from "./useStudentFilters";
import { useStudentDialog } from "./useStudentDialog";
import { useStudentDeleteDialog } from "./useStudentDeleteDialog";
import { extractApiError } from "@/lib/error";
import {
  useFetchUserStudents,
  useCreateUserStudent,
  useUpdateUserStudent,
  useDeleteUserStudent,
} from "./useUserStudent";
import { useFetchRole, useFetchStudyProgramOptions } from "./useUser";
import type { UserStudent, UserStudentFilters, UserStudentFormData } from "../types/userStudent";
import type { StudentFormData } from "../schema/studentFormSchema";

export function useStudentManagement() {
  const filters = useStudentFilters();
  const dialog = useStudentDialog();
  const deleteDialog = useStudentDeleteDialog();

  const isActiveFilter = filters.isActive === "all" ? undefined : filters.isActive === "true";

  const studentsQuery = useFetchUserStudents({
    search: filters.debouncedSearch,
    isActive: isActiveFilter,
    page: filters.page,
    limit: filters.limit,
  });

  const rolesQuery = useFetchRole();
  const studyProgramsQuery = useFetchStudyProgramOptions();

  const createStudentMutation = useCreateUserStudent();
  const updateStudentMutation = useUpdateUserStudent();
  const deleteStudentMutation = useDeleteUserStudent();

  const handleSubmit = async (data: StudentFormData) => {
    try {
      if (dialog.mode === "add") {
        const result = await createStudentMutation.mutateAsync(data);
        toast.success(result.message);
        dialog.close();
        filters.setPage(1);
      } else if (dialog.mode === "edit" && dialog.selectedStudent) {
        const result = await updateStudentMutation.mutateAsync({
          id: dialog.selectedStudent.id,
          data,
        });
        toast.success(result.message);
        dialog.close();
      }
    } catch (error) {
      const apiError = extractApiError(error);
      toast.error(apiError.message);
    }
  };

  const handleDeleteStudent = async (id: string) => {
    try {
      const result = await deleteStudentMutation.mutateAsync(id);
      toast.success(result.message);
      deleteDialog.close();
    } catch (error) {
      const apiError = extractApiError(error);
      toast.error(apiError.message);
    }
  };

  const pagination = studentsQuery.data?.pagination;

  return {
    filters,
    students: studentsQuery.data?.data || [],
    studentsLoading: studentsQuery.isLoading,
    pagination,
    roles: rolesQuery.data?.data || [],
    rolesLoading: rolesQuery.isLoading,
    studyPrograms: studyProgramsQuery.data || [],
    studyProgramsLoading: studyProgramsQuery.isLoading,
    dialog,
    deleteDialog,
    handleSubmit,
    deleteStudent: (student: UserStudent) => deleteDialog.openDelete(student),
    handleDeleteStudent,
    createStudentLoading: createStudentMutation.isPending,
    updateStudentLoading: updateStudentMutation.isPending,
    deleteStudentLoading: deleteStudentMutation.isPending,
  };
}
