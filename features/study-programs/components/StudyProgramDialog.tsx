"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { StudyProgramForm } from "./StudyProgramForm";
import { StudyProgramView } from "./StudyProgramView";
import { StudyProgram, StudyProgramDialogMode, FacultyOption, EducationalProgramOption } from "../types";
import { StudyProgramFormData } from "../schema/studyProgramFormSchema";
import { useFetchStudyProgramById } from "../hooks/useStudyProgram";
import { studyProgramManagementConfig } from "../config/studyProgramManagement";

interface StudyProgramDialogProps {
  isOpen: boolean;
  mode: StudyProgramDialogMode;
  selectedStudyProgram: StudyProgram | null;
  onClose: () => void;
  onSubmit: (data: StudyProgramFormData) => void;
  isLoading?: boolean;
  facultyOptions?: FacultyOption[];
  isLoadingFaculties?: boolean;
  educationalProgramOptions?: EducationalProgramOption[];
  isLoadingEducationalPrograms?: boolean;
}

export function StudyProgramDialog({
  isOpen,
  mode,
  selectedStudyProgram,
  onClose,
  onSubmit,
  isLoading,
  facultyOptions,
  isLoadingFaculties,
  educationalProgramOptions,
  isLoadingEducationalPrograms,
}: StudyProgramDialogProps) {
  const t = useTranslations();

  const { data: studyProgramData, isLoading: studyProgramLoading } =
    useFetchStudyProgramById(
      (mode === "view" || mode === "edit") && selectedStudyProgram
        ? selectedStudyProgram.id
        : null,
    );

  const dialogConfig = studyProgramManagementConfig.dialog[mode];
  const Icon = dialogConfig.icon;

  const isViewLoading = mode === "view" && studyProgramLoading;
  const isEditLoading = mode === "edit" && studyProgramLoading;
  const isFormLoading = isLoading || isEditLoading;

  const defaultValues: StudyProgramFormData | undefined = studyProgramData
    ? {
        facultyId: studyProgramData.facultyId,
        educationalProgramId: studyProgramData.educationalProgramId || "",
        code: studyProgramData.code,
        name: studyProgramData.name,
        description: studyProgramData.description || "",
      }
    : mode === "add"
      ? { facultyId: "", educationalProgramId: "", code: "", name: "", description: "" }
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
          <StudyProgramView
            studyProgram={studyProgramData || selectedStudyProgram}
            facultyOptions={facultyOptions}
            educationalProgramOptions={educationalProgramOptions}
            isLoading={isViewLoading}
          />
        ) : (
          <StudyProgramForm
            key={`${mode}-${selectedStudyProgram?.id || "new"}`}
            defaultValues={defaultValues}
            onSubmit={onSubmit}
            isLoading={isFormLoading}
            facultyOptions={facultyOptions}
            isLoadingFaculties={isLoadingFaculties}
            educationalProgramOptions={educationalProgramOptions}
            isLoadingEducationalPrograms={isLoadingEducationalPrograms}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
