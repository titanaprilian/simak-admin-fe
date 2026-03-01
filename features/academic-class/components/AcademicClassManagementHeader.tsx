"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import { Plus, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { academicClassManagementConfig } from "../config/academicClassManagement";

interface AcademicClassManagementHeaderProps {
  onAddAcademicClass?: () => void;
  onBulkCreate?: () => void;
  canCreate?: boolean;
}

export function AcademicClassManagementHeader({
  onAddAcademicClass,
  onBulkCreate,
  canCreate = true,
}: AcademicClassManagementHeaderProps) {
  const t = useTranslations();
  const addTitle = t("academicClass.add.title");
  const addLabel = addTitle.split(" ")[0];
  const bulkTitle = t("academicClass.bulkCreate.title");
  const bulkLabel = "Bulk";
  const AvatarIcon = academicClassManagementConfig.avatarIcon;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-branding-dark sm:h-14 sm:w-14 sm:rounded-xl">
          <AvatarIcon className="h-5 w-5 text-white sm:h-7 sm:w-7" />
        </div>
        <div>
          <h1 className="text-lg font-bold sm:text-2xl">
            {t(academicClassManagementConfig.pageTitleKey)}
          </h1>
          <p className="hidden text-xs text-muted-foreground sm:block sm:text-sm">
            {t(academicClassManagementConfig.descriptionKey)}
          </p>
        </div>
      </div>
      {canCreate && (
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="h-9 sm:h-10"
            onClick={onBulkCreate}
          >
            <Upload className="mr-1 h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">{bulkTitle}</span>
            <span className="sm:hidden">{bulkLabel}</span>
          </Button>
          <Button className="h-9 bg-branding-dark sm:h-10" onClick={onAddAcademicClass}>
            <Plus className="mr-1 h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">{addTitle}</span>
            <span className="sm:hidden">{addLabel}</span>
          </Button>
        </div>
      )}
    </div>
  );
}
