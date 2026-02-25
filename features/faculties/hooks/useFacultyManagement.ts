"use client";

import { toast } from "sonner";
import { useFacultyFilters } from "./useFacultyFilters";
import { useFacultyDialog } from "./useFacultyDialog";
import { useDeleteDialog } from "./useDeleteDialog";
import { FacultyFormData } from "../schema/facultyFormSchema";
import { extractApiError } from "@/lib/error";
import {
  useFetchFaculties,
  useCreateFaculty,
  useUpdateFaculty,
  useDeleteFaculty,
} from "./useFaculty";

export function useFacultyManagement() {
  const filters = useFacultyFilters();
  const facultiesQuery = useFetchFaculties({
    search: filters.debouncedSearch,
    page: filters.page,
    limit: filters.limit,
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,
  });
  const deleteFaculty = useDeleteFaculty();
  const createFaculty = useCreateFaculty();
  const updateFaculty = useUpdateFaculty();
  const dialog = useFacultyDialog();
  const deleteDialog = useDeleteDialog();

  const handleDeleteFaculty = (facultyId: string) => {
    deleteFaculty.mutate(facultyId, {
      onSuccess: (response) => {
        deleteDialog.close();
        toast.success(response.message || "Faculty deleted successfully");
      },
      onError: (error) => {
        const { message } = extractApiError(error);
        toast.error(message || "Failed to delete faculty");
      },
    });
  };

  const handleCreateFaculty = (data: FacultyFormData) => {
    createFaculty.mutate(data, {
      onSuccess: (response) => {
        dialog.close();
        toast.success(response.message || "Faculty created successfully");
      },
      onError: (error) => {
        const { message, issues } = extractApiError(error);
        if (issues.length > 0) {
          issues.forEach((issue) => {
            toast.error(`${issue.field}: ${issue.message}`);
          });
        } else {
          toast.error(message || "Failed to create faculty");
        }
      },
    });
  };

  const handleUpdateFaculty = (data: FacultyFormData) => {
    if (!dialog.selectedFaculty) return;
    updateFaculty.mutate(
      { id: dialog.selectedFaculty.id, data },
      {
        onSuccess: (response) => {
          dialog.close();
          toast.success(response.message || "Faculty updated successfully");
        },
        onError: (error) => {
          const { message, issues } = extractApiError(error);
          if (issues.length > 0) {
            issues.forEach((issue) => {
              toast.error(`${issue.field}: ${issue.message}`);
            });
          } else {
            toast.error(message || "Failed to update faculty");
          }
        },
      },
    );
  };

  const handleSubmit = (data: FacultyFormData) => {
    if (dialog.mode === "add") {
      handleCreateFaculty(data);
    } else {
      handleUpdateFaculty(data);
    }
  };

  return {
    filters,
    faculties: facultiesQuery.data?.data,
    pagination: facultiesQuery.data?.pagination,
    facultiesLoading: facultiesQuery.isLoading,
    facultiesError: facultiesQuery.error,
    refetchFaculties: facultiesQuery.refetch,
    deleteFaculty: deleteDialog.openDelete,
    handleDeleteFaculty,
    deleteFacultyAsync: deleteFaculty.mutateAsync,
    deleteFacultyLoading: deleteFaculty.isPending,
    deleteFacultySuccess: deleteFaculty.isSuccess,
    deleteFacultyError: deleteFaculty.isError,
    createFacultyLoading: createFaculty.isPending,
    updateFacultyLoading: updateFaculty.isPending,
    dialog,
    deleteDialog,
    handleSubmit,
  };
}
