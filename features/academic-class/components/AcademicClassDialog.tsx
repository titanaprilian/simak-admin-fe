"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "@/lib/i18n/useTranslation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { academicClassManagementConfig } from "../config/academicClassManagement";
import type { AcademicClass } from "../types/academicClass";
import {
  useFetchAcademicClassById,
  useFetchStudyProgramOptions,
  useFetchLecturerOptions,
} from "../hooks/useAcademicClassManagement";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { academicClassFormSchema } from "../schema/academicClassFormSchema";

type AcademicClassDialogMode = "create" | "edit" | "view";

interface AcademicClassDialogProps {
  isOpen: boolean;
  mode: AcademicClassDialogMode;
  selectedAcademicClass: AcademicClass | null;
  onClose: () => void;
  onSubmit: (data: AcademicClassFormData) => void;
  isLoading?: boolean;
}

export interface AcademicClassFormData {
  name: string;
  studyProgramId: string;
  enrollmentYear: number;
  capacity: number;
  advisorLecturerId?: string;
}

export function AcademicClassDialog({
  isOpen,
  mode,
  selectedAcademicClass,
  onClose,
  onSubmit,
  isLoading,
}: AcademicClassDialogProps) {
  const t = useTranslations();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { data: academicClassData, isLoading: academicClassLoading } =
    useFetchAcademicClassById(
      (mode === "view" || mode === "edit") && selectedAcademicClass
        ? selectedAcademicClass.id
        : null,
    );

  const { data: studyProgramOptions, isLoading: studyProgramsLoading } =
    useFetchStudyProgramOptions();
  const { data: lecturerOptions, isLoading: lecturersLoading } =
    useFetchLecturerOptions();

  const dialogTitles: Record<AcademicClassDialogMode, string> = {
    create: academicClassManagementConfig.dialogs.add.titleKey,
    edit: academicClassManagementConfig.dialogs.edit.titleKey,
    view: academicClassManagementConfig.dialogs.view.titleKey,
  };

  const dialogDescriptions: Record<AcademicClassDialogMode, string> = {
    create: academicClassManagementConfig.dialogs.add.descriptionKey,
    edit: academicClassManagementConfig.dialogs.edit.descriptionKey,
    view: academicClassManagementConfig.dialogs.view.descriptionKey,
  };

  const isViewLoading = mode === "view" && academicClassLoading;
  const isEditLoading = mode === "edit" && academicClassLoading;
  const isFormLoading = isLoading || isEditLoading;

  const getInitialValues = (): AcademicClassFormData => {
    if (academicClassData) {
      return {
        name: academicClassData.name,
        studyProgramId: academicClassData.studyProgram?.id || "",
        enrollmentYear: academicClassData.enrollmentYear,
        capacity: academicClassData.capacity,
        advisorLecturerId: academicClassData.advisorLecturer?.id || undefined,
      };
    }
    if (selectedAcademicClass && mode === "edit") {
      return {
        name: selectedAcademicClass.name,
        studyProgramId: selectedAcademicClass.studyProgram?.id || "",
        enrollmentYear: selectedAcademicClass.enrollmentYear,
        capacity: selectedAcademicClass.capacity,
        advisorLecturerId:
          selectedAcademicClass.advisorLecturer?.id || undefined,
      };
    }
    return {
      name: "",
      studyProgramId: "",
      enrollmentYear: 2024,
      capacity: 30,
      advisorLecturerId: undefined,
    };
  };

  const form = useForm<AcademicClassFormData>({
    resolver: zodResolver(academicClassFormSchema),
    defaultValues: getInitialValues(),
  });

  useEffect(() => {
    if (isOpen) {
      form.reset(getInitialValues());
    }
  }, [isOpen, academicClassData, selectedAcademicClass, form]);

  const getStudyProgramName = (id: string) => {
    return studyProgramOptions?.find((sp) => sp.id === id)?.name || "-";
  };

  const getLecturerName = (id?: string) => {
    if (!id) return "-";
    return lecturerOptions?.find((l) => l.id === id)?.name || "-";
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px]">
        <DialogHeader className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-branding-dark">
              <academicClassManagementConfig.avatarIcon className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-lg">
                {t(dialogTitles[mode])}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {t(dialogDescriptions[mode])}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {mode === "view" ? (
          <div className="space-y-4">
            {isViewLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ) : (
              <>
                <div className="flex flex-col items-center gap-2 py-2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-branding-dark">
                    <academicClassManagementConfig.avatarIcon className="h-7 w-7 text-white" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-base font-semibold">
                      {academicClassData?.name || selectedAcademicClass?.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {academicClassData?.studyProgram?.name ||
                        selectedAcademicClass?.studyProgram?.name ||
                        "-"}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border">
                  {academicClassManagementConfig.viewFields.map((field, index) => {
                    let value: string = "";

                    switch (field.value) {
                      case "studyProgram":
                        value =
                          academicClassData?.studyProgram?.name ||
                          selectedAcademicClass?.studyProgram?.name ||
                          "-";
                        break;
                      case "enrollmentYear":
                        value = String(
                          academicClassData?.enrollmentYear ||
                            selectedAcademicClass?.enrollmentYear ||
                            "-"
                        );
                        break;
                      case "capacity":
                        value = String(
                          academicClassData?.capacity ||
                            selectedAcademicClass?.capacity ||
                            "-"
                        );
                        break;
                      case "advisorLecturer":
                        value =
                          academicClassData?.advisorLecturer?.name ||
                          selectedAcademicClass?.advisorLecturer?.name ||
                          "-";
                        break;
                    }

                    const FieldIcon = field.icon;

                    return (
                      <div
                        key={field.labelKey}
                        className={`flex items-center gap-3 px-3 py-2.5 ${
                          index !==
                          academicClassManagementConfig.viewFields.length - 1
                            ? "border-b"
                            : ""
                        }`}
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                          <FieldIcon className="h-3.5 w-3.5 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-muted-foreground">
                            {t(field.labelKey)}
                          </p>
                          <p className="font-medium text-sm">{value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="text-[10px] text-muted-foreground space-y-0.5">
                  <p>
                    Created:{" "}
                    {new Date(
                      academicClassData?.createdAt ||
                        selectedAcademicClass?.createdAt ||
                        ""
                    ).toLocaleString()}
                  </p>
                  {(academicClassData?.updatedAt ||
                    selectedAcademicClass?.updatedAt) && (
                    <p>
                      Last Updated:{" "}
                      {new Date(
                        academicClassData?.updatedAt ||
                          selectedAcademicClass?.updatedAt ||
                          ""
                      ).toLocaleString()}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        ) : (
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                {t(academicClassManagementConfig.form.name.labelKey)}
              </Label>
              <Input
                id="name"
                placeholder={t(
                  academicClassManagementConfig.form.name.placeholderKey,
                )}
                {...form.register("name")}
              />
              {form.formState.errors.name && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="studyProgramId">
                {t(academicClassManagementConfig.form.studyProgram.labelKey)}
              </Label>
              <Select
                value={form.watch("studyProgramId")}
                onValueChange={(value) =>
                  form.setValue("studyProgramId", value)
                }
                disabled={studyProgramsLoading}
              >
                <SelectTrigger className="w-full">
                  <SelectValue
                    placeholder={
                      studyProgramsLoading
                        ? t("common.loading")
                        : t(
                            academicClassManagementConfig.form.studyProgram
                              .placeholderKey,
                          )
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {mounted && !studyProgramsLoading
                    ? studyProgramOptions?.map((sp) => (
                        <SelectItem key={sp.id} value={sp.id}>
                          {sp.name}
                        </SelectItem>
                      ))
                    : null}
                </SelectContent>
              </Select>
              {form.formState.errors.studyProgramId && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.studyProgramId.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <Label htmlFor="enrollmentYear">
                  {t(
                    academicClassManagementConfig.form.enrollmentYear.labelKey,
                  )}
                </Label>
                <Input
                  id="enrollmentYear"
                  type="number"
                  placeholder={t(
                    academicClassManagementConfig.form.enrollmentYear
                      .placeholderKey,
                  )}
                  {...form.register("enrollmentYear", {
                    valueAsNumber: true,
                  })}
                />
                {form.formState.errors.enrollmentYear && (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.enrollmentYear.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity">
                  {t(academicClassManagementConfig.form.capacity.labelKey)}
                </Label>
                <Input
                  id="capacity"
                  type="number"
                  placeholder={t(
                    academicClassManagementConfig.form.capacity.placeholderKey,
                  )}
                  {...form.register("capacity", {
                    valueAsNumber: true,
                  })}
                />
                {form.formState.errors.capacity && (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.capacity.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="advisorLecturerId">
                {t(academicClassManagementConfig.form.advisorLecturer.labelKey)}
              </Label>
              <Select
                value={form.watch("advisorLecturerId") || ""}
                onValueChange={(value) =>
                  form.setValue("advisorLecturerId", value || undefined)
                }
                disabled={lecturersLoading}
              >
                <SelectTrigger className="w-full">
                  <SelectValue
                    placeholder={
                      lecturersLoading
                        ? t("common.loading")
                        : t(
                            academicClassManagementConfig.form.advisorLecturer
                              .placeholderKey,
                          )
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {mounted && !lecturersLoading ? (
                    <>
                      {lecturerOptions?.map((lecturer) => (
                        <SelectItem key={lecturer.id} value={lecturer.id}>
                          {lecturer.name}
                        </SelectItem>
                      ))}
                    </>
                  ) : null}
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="submit"
                disabled={isFormLoading}
                className="bg-branding-dark"
              >
                {isFormLoading
                  ? t(academicClassManagementConfig.form.savingText)
                  : t(academicClassManagementConfig.form.saveButton)}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
