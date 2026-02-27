"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LecturerForm } from "./LecturerForm";
import { LecturerView } from "./LecturerView";
import {
  FacultyOption,
  Lecturer,
  LecturerDialogMode,
  StudyProgramOption,
} from "../types";
import { LecturerFormData } from "../schema/lecturerFormSchema";
import { useFetchLecturerById } from "../hooks/useLecturer";
import { lecturerManagementConfig } from "../config/lecturerManagement";
import { Role } from "@/features/user/types";

interface LecturerDialogProps {
  isOpen: boolean;
  mode: LecturerDialogMode;
  selectedLecturer: Lecturer | null;
  onClose: () => void;
  onSubmit: (data: LecturerFormData) => void;
  isLoading?: boolean;
  studyProgramOptions?: StudyProgramOption[];
  createStudyProgramOptions?: StudyProgramOption[];
  isLoadingStudyPrograms?: boolean;
  isLoadingCreateStudyPrograms?: boolean;
  facultyOptions?: FacultyOption[];
  isLoadingFaculties?: boolean;
  selectedFacultyId?: string;
  onFacultyChange?: (facultyId: string) => void;
  isSuperAdmin?: boolean;
  isStudyProgramAdmin?: boolean;
  scopedStudyProgramId?: string;
  roles?: Role[];
  isLoadingRoles?: boolean;
}

export function LecturerDialog({
  isOpen,
  mode,
  selectedLecturer,
  onClose,
  onSubmit,
  isLoading,
  studyProgramOptions,
  createStudyProgramOptions,
  isLoadingStudyPrograms,
  isLoadingCreateStudyPrograms,
  facultyOptions,
  isLoadingFaculties,
  selectedFacultyId,
  onFacultyChange,
  isSuperAdmin,
  isStudyProgramAdmin,
  scopedStudyProgramId,
  roles,
  isLoadingRoles,
}: LecturerDialogProps) {
  const t = useTranslations();

  const { data: lecturerData, isLoading: lecturerLoading } = useFetchLecturerById(
    (mode === "view" || mode === "edit") && selectedLecturer
      ? selectedLecturer.id
      : null,
  );

  const dialogConfig = lecturerManagementConfig.dialog[mode];
  const Icon = dialogConfig.icon;

  const isViewLoading = mode === "view" && lecturerLoading;
  const isEditLoading = mode === "edit" && lecturerLoading;
  const isFormLoading = isLoading || isEditLoading;

  const defaultValues: LecturerFormData | undefined = lecturerData
    ? {
        userId: lecturerData.userId,
        fullName: lecturerData.fullName,
        gender: lecturerData.gender,
        studyProgramId: lecturerData.studyProgramId,
        nidn: lecturerData.nidn || "",
      }
    : mode === "add"
      ? {
          userId: "",
          fullName: "",
          gender: "MALE",
          studyProgramId:
            isStudyProgramAdmin && scopedStudyProgramId ? scopedStudyProgramId : "",
          nidn: "",
        }
      : undefined;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px]">
        <DialogHeader className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-branding-dark">
              <Icon className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-lg">{t(dialogConfig.titleKey)}</DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {t(dialogConfig.descriptionKey)}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {mode === "view" ? (
          <LecturerView
            lecturer={lecturerData || selectedLecturer}
            studyProgramOptions={studyProgramOptions}
            isLoading={isViewLoading}
          />
        ) : (
          <LecturerForm
            key={`${mode}-${selectedLecturer?.id || "new"}`}
            defaultValues={defaultValues}
            onSubmit={onSubmit}
            isLoading={isFormLoading}
            isAddMode={mode === "add"}
            studyProgramOptions={
              mode === "add"
                ? (createStudyProgramOptions ?? studyProgramOptions)
                : studyProgramOptions
            }
            isLoadingStudyPrograms={
              mode === "add"
                ? (isLoadingCreateStudyPrograms ?? isLoadingStudyPrograms)
                : isLoadingStudyPrograms
            }
            facultyOptions={facultyOptions}
            isLoadingFaculties={isLoadingFaculties}
            selectedFacultyId={selectedFacultyId}
            onFacultyChange={onFacultyChange}
            showFacultySelector={mode === "add" && Boolean(isSuperAdmin)}
            forceStudyProgramId={
              mode === "add" && isStudyProgramAdmin
                ? scopedStudyProgramId
                : undefined
            }
            roles={roles}
            isLoadingRoles={isLoadingRoles}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
