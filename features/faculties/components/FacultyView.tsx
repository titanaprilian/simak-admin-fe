"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import { Faculty } from "../types";
import { facultyManagementConfig } from "../config/facultyManagement";
import { FacultyViewSkeleton } from "./FacultyViewSkeleton";

interface FacultyViewProps {
  faculty: Faculty | null | undefined;
  isLoading?: boolean;
}

export function FacultyView({ faculty, isLoading }: FacultyViewProps) {
  const t = useTranslations();

  if (isLoading) {
    return <FacultyViewSkeleton />;
  }

  if (!faculty) {
    return null;
  }

  const fields = facultyManagementConfig.viewFields.map((field) => {
    let value: string = "";

    switch (field.value) {
      case "code":
        value = faculty.code;
        break;
      case "name":
        value = faculty.name;
        break;
      case "description":
        value = faculty.description || "-";
        break;
    }

    return {
      ...field,
      label: t(field.labelKey),
      value,
    };
  });

  const AvatarIcon = facultyManagementConfig.avatarIcon;

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center gap-2 py-2">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-branding-dark">
          <AvatarIcon className="h-7 w-7 text-white" />
        </div>
        <div className="text-center">
          <h3 className="text-base font-semibold">{faculty.name}</h3>
          <p className="text-xs text-muted-foreground">{faculty.code}</p>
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

      {faculty.programs && faculty.programs.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground px-1">
            Programs
          </p>

          <div className="rounded-lg border">
            {faculty.programs.map((program, index) => (
              <div
                key={program.id}
                className={`flex items-center gap-3 px-3 py-2.5 ${
                  index !== (faculty.programs?.length || 0) - 1 ? "border-b" : ""
                }`}
              >
                <div className="flex-1">
                  <p className="font-medium text-sm">{program.name}</p>
                  <p className="text-xs text-muted-foreground">{program.code}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="text-[10px] text-muted-foreground space-y-0.5">
        <p>Created: {new Date(faculty.createdAt).toLocaleString()}</p>
        {faculty.updatedAt && (
          <p>Last Updated: {new Date(faculty.updatedAt).toLocaleString()}</p>
        )}
      </div>
    </div>
  );
}
