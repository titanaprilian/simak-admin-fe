"use client";

import { toast } from "sonner";
import { useStudyProgramFilters } from "./useStudyProgramFilters";
import { useStudyProgramDialog } from "./useStudyProgramDialog";
import { useDeleteDialog } from "./useDeleteDialog";
import { StudyProgramFormData } from "../schema/studyProgramFormSchema";
import { extractApiError } from "@/lib/error";
import {
  useCreateStudyProgram,
  useDeleteStudyProgram,
  useFetchEducationalProgramOptions,
  useFetchFacultyOptions,
  useFetchStudyPrograms,
  useUpdateStudyProgram,
} from "./useStudyProgram";

export function useStudyProgramManagement() {
  const filters = useStudyProgramFilters();
  const studyProgramsQuery = useFetchStudyPrograms({
    search: filters.debouncedSearch,
    facultyId: filters.facultyId,
    page: filters.page,
    limit: filters.limit,
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,
  });
  const facultyOptionsQuery = useFetchFacultyOptions();
  const educationalProgramOptionsQuery = useFetchEducationalProgramOptions();

  const deleteStudyProgram = useDeleteStudyProgram();
  const createStudyProgram = useCreateStudyProgram();
  const updateStudyProgram = useUpdateStudyProgram();
  const dialog = useStudyProgramDialog();
  const deleteDialog = useDeleteDialog();

  const handleDeleteStudyProgram = (studyProgramId: string) => {
    deleteStudyProgram.mutate(studyProgramId, {
      onSuccess: (response) => {
        deleteDialog.close();
        toast.success(response.message || "Study program deleted successfully");
      },
      onError: (error) => {
        const { message } = extractApiError(error);
        toast.error(message || "Failed to delete study program");
      },
    });
  };

  const handleCreateStudyProgram = (data: StudyProgramFormData) => {
    createStudyProgram.mutate(data, {
      onSuccess: (response) => {
        dialog.close();
        toast.success(response.message || "Study program created successfully");
      },
      onError: (error) => {
        const { message, issues } = extractApiError(error);

        if (issues.length > 0) {
          issues.forEach((issue) => {
            toast.error(`${issue.field}: ${issue.message}`);
          });
        } else {
          toast.error(message || "Failed to create study program");
        }
      },
    });
  };

  const handleUpdateStudyProgram = (data: StudyProgramFormData) => {
    if (!dialog.selectedStudyProgram) return;

    updateStudyProgram.mutate(
      { id: dialog.selectedStudyProgram.id, data },
      {
        onSuccess: (response) => {
          dialog.close();
          toast.success(response.message || "Study program updated successfully");
        },
        onError: (error) => {
          const { message, issues } = extractApiError(error);

          if (issues.length > 0) {
            issues.forEach((issue) => {
              toast.error(`${issue.field}: ${issue.message}`);
            });
          } else {
            toast.error(message || "Failed to update study program");
          }
        },
      },
    );
  };

  const handleSubmit = (data: StudyProgramFormData) => {
    if (dialog.mode === "add") {
      handleCreateStudyProgram(data);
    } else {
      handleUpdateStudyProgram(data);
    }
  };

  return {
    filters,
    studyPrograms: studyProgramsQuery.data?.data,
    pagination: studyProgramsQuery.data?.pagination,
    studyProgramsLoading: studyProgramsQuery.isLoading,
    facultyOptions: facultyOptionsQuery.data,
    facultyOptionsLoading: facultyOptionsQuery.isLoading,
    educationalProgramOptions: educationalProgramOptionsQuery.data,
    educationalProgramOptionsLoading: educationalProgramOptionsQuery.isLoading,
    dialog,
    deleteDialog,
    deleteStudyProgram: deleteDialog.openDelete,
    handleDeleteStudyProgram,
    handleSubmit,
    createStudyProgramLoading: createStudyProgram.isPending,
    updateStudyProgramLoading: updateStudyProgram.isPending,
    deleteStudyProgramLoading: deleteStudyProgram.isPending,
  };
}
