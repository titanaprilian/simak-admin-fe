"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { FacultyForm } from "./FacultyForm";
import { FacultyView } from "./FacultyView";
import { Faculty, FacultyDialogMode } from "../types";
import { FacultyFormData } from "../schema/facultyFormSchema";
import { useFetchFacultyById } from "../hooks/useFaculty";
import { facultyManagementConfig } from "../config/facultyManagement";

interface FacultyDialogProps {
  isOpen: boolean;
  mode: FacultyDialogMode;
  selectedFaculty: Faculty | null;
  onClose: () => void;
  onSubmit: (data: FacultyFormData) => void;
  isLoading?: boolean;
}

export function FacultyDialog({
  isOpen,
  mode,
  selectedFaculty,
  onClose,
  onSubmit,
  isLoading,
}: FacultyDialogProps) {
  const t = useTranslations();

  const { data: facultyData, isLoading: facultyLoading } = useFetchFacultyById(
    (mode === "view" || mode === "edit") && selectedFaculty
      ? selectedFaculty.id
      : null,
  );

  const dialogConfig = facultyManagementConfig.dialog[mode];
  const Icon = dialogConfig.icon;

  const isViewLoading = mode === "view" && facultyLoading;
  const isEditLoading = mode === "edit" && facultyLoading;
  const isFormLoading = isLoading || isEditLoading;

  const defaultValues: FacultyFormData | undefined = facultyData
    ? {
        code: facultyData.code,
        name: facultyData.name,
        description: facultyData.description || "",
      }
    : mode === "edit" && facultyLoading
      ? undefined
      : selectedFaculty
        ? {
            code: selectedFaculty.code,
            name: selectedFaculty.name,
            description: selectedFaculty.description || "",
          }
        : { code: "", name: "", description: "" };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-branding-dark">
              <Icon className="h-5 w-5 text-white" />
            </div>

            <div>
              <DialogTitle className="text-lg">
                {t(dialogConfig.titleKey)}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {t(dialogConfig.descriptionKey)}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {mode === "view" ? (
          <FacultyView
            faculty={facultyData || selectedFaculty}
            isLoading={isViewLoading}
          />
        ) : (
          <FacultyForm
            defaultValues={defaultValues}
            onSubmit={onSubmit}
            isLoading={isFormLoading}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
