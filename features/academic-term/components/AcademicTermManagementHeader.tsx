"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { academicTermManagementConfig } from "../config/academicTermManagement";

interface AcademicTermManagementHeaderProps {
  onAddAcademicTerm: () => void;
  canCreate?: boolean;
}

export function AcademicTermManagementHeader({
  onAddAcademicTerm,
  canCreate = true,
}: AcademicTermManagementHeaderProps) {
  const t = useTranslations();
  const addTitle = t(academicTermManagementConfig.dialogs.add.titleKey);
  const addLabel = addTitle.split(" ")[0];
  const AvatarIcon = academicTermManagementConfig.avatarIcon;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-branding-dark sm:h-14 sm:w-14 sm:rounded-xl">
          <AvatarIcon className="h-5 w-5 text-white sm:h-7 sm:w-7" />
        </div>
        <div>
          <h1 className="text-lg font-bold sm:text-2xl">
            {t(academicTermManagementConfig.pageTitleKey)}
          </h1>
          <p className="hidden text-xs text-muted-foreground sm:block sm:text-sm">
            {t(academicTermManagementConfig.descriptionKey)}
          </p>
        </div>
      </div>
      {canCreate && (
        <Button className="h-9 bg-branding-dark sm:h-10" onClick={onAddAcademicTerm}>
          <Plus className="mr-1 h-4 w-4 sm:mr-2" />
          <span className="hidden sm:inline">{addTitle}</span>
          <span className="sm:hidden">{addLabel}</span>
        </Button>
      )}
    </div>
  );
}
