"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { academicTermManagementConfig } from "../config/academicTermManagement";
import type { AcademicTerm } from "../types/academicTerm";

interface DeleteAcademicTermDialogProps {
  isOpen: boolean;
  academicTerm: AcademicTerm | null;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

export function DeleteAcademicTermDialog({
  isOpen,
  academicTerm,
  onClose,
  onConfirm,
  isLoading,
}: DeleteAcademicTermDialogProps) {
  const t = useTranslations();

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive">
              <academicTermManagementConfig.avatarIcon className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-lg">
                {t(academicTermManagementConfig.dialogs.delete.titleKey)}
              </DialogTitle>
            </div>
          </div>
          <DialogDescription className="text-sm text-muted-foreground">
            {t(academicTermManagementConfig.dialogs.delete.descriptionKey)}
          </DialogDescription>
        </DialogHeader>

        {academicTerm && (
          <div className="rounded-lg bg-muted p-3">
            <p className="font-medium">{academicTerm.academicYear}</p>
            <p className="text-sm text-muted-foreground">
              {academicTerm.termType} - {academicTerm.termOrder}
            </p>
          </div>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            {t("common.cancel")}
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isLoading}
            className="bg-destructive"
          >
            {isLoading ? t("common.deleting") : t(academicTermManagementConfig.dialogs.delete.confirmButtonKey)}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
