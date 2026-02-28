"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import {
  EducationalProgramOption,
  FacultyOption,
  StudyProgram,
} from "../types";
import { studyProgramManagementConfig } from "../config/studyProgramManagement";
import { StudyProgramViewSkeleton } from "./StudyProgramViewSkeleton";

interface StudyProgramViewProps {
  studyProgram: StudyProgram | null | undefined;
  facultyOptions?: FacultyOption[];
  educationalProgramOptions?: EducationalProgramOption[];
  isLoading?: boolean;
}

export function StudyProgramView({
  studyProgram,
  facultyOptions,
  educationalProgramOptions,
  isLoading,
}: StudyProgramViewProps) {
  const t = useTranslations();

  if (isLoading) {
    return <StudyProgramViewSkeleton />;
  }

  if (!studyProgram) {
    return null;
  }

  const facultyName =
    facultyOptions?.find((f) => f.id === studyProgram.facultyId)?.name ||
    studyProgram.faculty?.name ||
    studyProgram.facultyId;

  const educationalProgramName = studyProgram.educationalProgram
    ? `${studyProgram.educationalProgram.name} - ${studyProgram.educationalProgram.level}`
    : educationalProgramOptions?.find((ep) => ep.id === studyProgram.educationalProgramId)
        ?.name || "-";

  const fields = studyProgramManagementConfig.viewFields.map((field) => {
    let value: string = "";

    switch (field.value) {
      case "code":
        value = studyProgram.code;
        break;
      case "name":
        value = studyProgram.name;
        break;
      case "faculty":
        value = facultyName;
        break;
      case "educationalProgram":
        value = educationalProgramName;
        break;
      case "description":
        value = studyProgram.description || "-";
        break;
    }

    return {
      ...field,
      label: t(field.labelKey),
      value,
    };
  });

  const AvatarIcon = studyProgramManagementConfig.avatarIcon;

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center gap-2 py-2">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-branding-dark">
          <AvatarIcon className="h-7 w-7 text-white" />
        </div>
        <div className="text-center">
          <h3 className="text-base font-semibold">{studyProgram.name}</h3>
          <p className="text-xs text-muted-foreground">{studyProgram.code}</p>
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
              <p className="font-medium text-sm">{field.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-[10px] text-muted-foreground space-y-0.5">
        <p>Created: {new Date(studyProgram.createdAt).toLocaleString()}</p>
        {studyProgram.updatedAt && (
          <p>Last Updated: {new Date(studyProgram.updatedAt).toLocaleString()}</p>
        )}
      </div>
    </div>
  );
}
