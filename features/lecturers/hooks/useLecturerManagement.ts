"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/context/AuthProvider";
import { useLecturerFilters } from "./useLecturerFilters";
import { useLecturerDialog } from "./useLecturerDialog";
import { useDeleteDialog } from "./useDeleteDialog";
import { LecturerFormData } from "../schema/lecturerFormSchema";
import { extractApiError } from "@/lib/error";
import {
  useCreateUserLecturer,
  useDeleteLecturer,
  useFetchFacultyOptions,
  useFetchLecturers,
  useFetchStudyProgramOptions,
  useUpdateLecturer,
} from "./useLecturer";
import { useFetchRole } from "@/features/user/hooks/useUser";

function normalizeRole(roleName?: string) {
  return (roleName || "").toLowerCase();
}

function extractScope(user: ReturnType<typeof useAuth>["user"]) {
  const facultyId =
    user?.facultyId || user?.faculty?.id || user?.studyProgram?.facultyId || user?.studyProgram?.faculty?.id || "";

  const studyProgramId = user?.studyProgramId || user?.studyProgram?.id || "";

  return { facultyId, studyProgramId };
}

export function useLecturerManagement() {
  const { user } = useAuth();
  const filters = useLecturerFilters();
  const dialog = useLecturerDialog();
  const deleteDialog = useDeleteDialog();

  const roleName = normalizeRole(user?.roleName);
  const { facultyId: scopedFacultyId, studyProgramId: scopedStudyProgramId } =
    extractScope(user);

  const isSuperAdmin = roleName.includes("superadmin");
  const isFacultyAdmin =
    !isSuperAdmin && (roleName.includes("fakultas") || roleName.includes("faculty"));
  const isStudyProgramAdmin =
    !isSuperAdmin &&
    (roleName.includes("prodi") ||
      roleName.includes("study program") ||
      roleName.includes("program studi"));

  const [selectedFacultyId, setSelectedFacultyId] = useState<string>("");

  const lecturersQuery = useFetchLecturers({
    search: filters.debouncedSearch,
    studyProgramId: filters.studyProgramId,
    page: filters.page,
    limit: filters.limit,
  });

  const studyProgramOptionsQuery = useFetchStudyProgramOptions();
  const facultyOptionsQuery = useFetchFacultyOptions(isSuperAdmin);

  const effectiveSelectedFacultyId = isSuperAdmin
    ? selectedFacultyId
    : scopedFacultyId;
  const formFacultyFilter = effectiveSelectedFacultyId;
  const formStudyProgramOptionsQuery = useFetchStudyProgramOptions({
    facultyId: formFacultyFilter || undefined,
    enabled: isSuperAdmin ? Boolean(selectedFacultyId) : true,
  });

  const scopedFormStudyProgramOptions = useMemo(() => {
    const options = formStudyProgramOptionsQuery.data || [];

    if (isStudyProgramAdmin && scopedStudyProgramId) {
      return options.filter((option) => option.id === scopedStudyProgramId);
    }

    return options;
  }, [
    formStudyProgramOptionsQuery.data,
    isStudyProgramAdmin,
    scopedStudyProgramId,
  ]);

  const deleteLecturer = useDeleteLecturer();
  const createUserLecturer = useCreateUserLecturer();
  const updateLecturer = useUpdateLecturer();
  const rolesQuery = useFetchRole();

  const handleDeleteLecturer = (lecturerId: string) => {
    deleteLecturer.mutate(lecturerId, {
      onSuccess: (response) => {
        deleteDialog.close();
        toast.success(response.message || "Lecturer deleted successfully");
      },
      onError: (error) => {
        const { message } = extractApiError(error);
        toast.error(message || "Failed to delete lecturer");
      },
    });
  };

  const handleCreateLecturer = (data: LecturerFormData) => {
    if (!data.loginId || !data.email || !data.password || !data.roleId) {
      toast.error("User data is incomplete");
      return;
    }

    createUserLecturer.mutate({
      loginId: data.loginId,
      email: data.email,
      password: data.password,
      roleId: data.roleId,
      isActive: data.isActive ?? true,
      lecturerFullName: data.fullName,
      lecturerGender: data.gender,
      lecturerStudyProgramId: data.studyProgramId,
      lecturerNidn: data.nidn,
    }, {
      onSuccess: (response) => {
        dialog.close();
        toast.success(response.message || "Lecturer created successfully");
      },
      onError: (error) => {
        const { message, issues } = extractApiError(error);

        if (issues.length > 0) {
          issues.forEach((issue) => {
            toast.error(`${issue.field}: ${issue.message}`);
          });
        } else {
          toast.error(message || "Failed to create lecturer");
        }
      },
    });
  };

  const handleUpdateLecturer = (data: LecturerFormData) => {
    if (!dialog.selectedLecturer) return;

    updateLecturer.mutate(
      { id: dialog.selectedLecturer.id, data },
      {
        onSuccess: (response) => {
          dialog.close();
          toast.success(response.message || "Lecturer updated successfully");
        },
        onError: (error) => {
          const { message, issues } = extractApiError(error);

          if (issues.length > 0) {
            issues.forEach((issue) => {
              toast.error(`${issue.field}: ${issue.message}`);
            });
          } else {
            toast.error(message || "Failed to update lecturer");
          }
        },
      },
    );
  };

  const handleSubmit = (data: LecturerFormData) => {
    if (dialog.mode === "add") {
      handleCreateLecturer(data);
    } else {
      handleUpdateLecturer(data);
    }
  };

  return {
    filters,
    lecturers: lecturersQuery.data?.data,
    pagination: lecturersQuery.data?.pagination,
    lecturersLoading: lecturersQuery.isLoading,
    studyProgramOptions: studyProgramOptionsQuery.data,
    studyProgramOptionsLoading: studyProgramOptionsQuery.isLoading,
    dialog,
    deleteDialog,
    deleteLecturer: deleteDialog.openDelete,
    handleDeleteLecturer,
    handleSubmit,
    createLecturerLoading: createUserLecturer.isPending,
    updateLecturerLoading: updateLecturer.isPending,
    deleteLecturerLoading: deleteLecturer.isPending,
    roles: rolesQuery.data?.data,
    rolesLoading: rolesQuery.isLoading,
    roleScope: {
      isSuperAdmin,
      isFacultyAdmin,
      isStudyProgramAdmin,
      selectedFacultyId: effectiveSelectedFacultyId,
      setSelectedFacultyId,
      scopedFacultyId,
      scopedStudyProgramId,
      facultyOptions: facultyOptionsQuery.data || [],
      facultyOptionsLoading: facultyOptionsQuery.isLoading,
      formStudyProgramOptions: scopedFormStudyProgramOptions,
      formStudyProgramOptionsLoading: formStudyProgramOptionsQuery.isLoading,
    },
  };
}
