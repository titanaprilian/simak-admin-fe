"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import { LecturerDetail, StudyProgramOption } from "../types";
import { lecturerManagementConfig } from "../config/lecturerManagement";
import { LecturerViewSkeleton } from "./LecturerViewSkeleton";

interface LecturerViewProps {
  lecturer: LecturerDetail | null | undefined;
  studyProgramOptions?: StudyProgramOption[];
  isLoading?: boolean;
}

export function LecturerView({
  lecturer,
  studyProgramOptions,
  isLoading,
}: LecturerViewProps) {
  const t = useTranslations();

  if (isLoading) {
    return <LecturerViewSkeleton />;
  }

  if (!lecturer) {
    return null;
  }

  const studyProgramName =
    lecturer.studyProgram?.name ||
    studyProgramOptions?.find((s) => s.id === lecturer.studyProgramId)?.name ||
    lecturer.studyProgramId;

  const genderText =
    lecturer.gender === "MALE"
      ? t("lecturer.form.gender.male")
      : t("lecturer.form.gender.female");

  const fields = lecturerManagementConfig.viewFields.map((field) => {
    let value = "-";

    switch (field.value) {
      case "fullName":
        value = lecturer.fullName;
        break;
      case "gender":
        value = genderText;
        break;
      case "nidn":
        value = lecturer.nidn || "-";
        break;
      case "studyProgram":
        value = studyProgramName;
        break;
      case "email":
        value = lecturer.user?.email || "-";
        break;
    }

    return {
      ...field,
      label: t(field.labelKey),
      value,
    };
  });

  const AvatarIcon = lecturerManagementConfig.avatarIcon;

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center gap-2 py-2">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-branding-dark">
          <AvatarIcon className="h-7 w-7 text-white" />
        </div>
        <div className="text-center">
          <h3 className="text-base font-semibold">{lecturer.fullName}</h3>
          <p className="text-xs text-muted-foreground">{lecturer.nidn || "-"}</p>
        </div>
      </div>

      <div className="rounded-lg border">
        {fields.map((field, index) => (
          <div
            key={field.labelKey}
            className={`flex items-center gap-3 px-3 py-2.5 ${
              index !== fields.length - 1 ? "border-b" : ""
            }`}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
              <field.icon className="h-3.5 w-3.5 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">{field.label}</p>
              <p className="text-sm font-medium">{field.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-0.5 text-[10px] text-muted-foreground">
        <p>Created: {new Date(lecturer.createdAt).toLocaleString()}</p>
        {lecturer.updatedAt && (
          <p>Last Updated: {new Date(lecturer.updatedAt).toLocaleString()}</p>
        )}
      </div>
    </div>
  );
}
