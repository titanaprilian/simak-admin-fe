"use client";

import { useEffect } from "react";
import { useTranslations } from "@/lib/i18n/useTranslation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { academicClassManagementConfig } from "../config/academicClassManagement";
import { useFetchStudyProgramOptions } from "../hooks/useAcademicClassManagement";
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

interface AcademicClassBulkDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: AcademicClassBulkFormData) => void;
  isLoading?: boolean;
}

export interface AcademicClassBulkFormData {
  studyProgramId: string;
  enrollmentYear: number;
  totalClasses: number;
  capacity: number;
}

export const academicClassBulkFormSchema = z.object({
  studyProgramId: z.string().min(1, "Study program is required"),
  enrollmentYear: z
    .number()
    .min(2000, "Year must be 2000 or later"),
  totalClasses: z
    .number()
    .min(1, "At least 1 class is required")
    .max(26, "Maximum 26 classes allowed"),
  capacity: z
    .number()
    .min(1, "Capacity must be at least 1"),
});

export function AcademicClassBulkDialog({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
}: AcademicClassBulkDialogProps) {
  const t = useTranslations();

  const { data: studyProgramOptions, isLoading: studyProgramsLoading } =
    useFetchStudyProgramOptions();

  const form = useForm<AcademicClassBulkFormData>({
    resolver: zodResolver(academicClassBulkFormSchema),
    defaultValues: {
      studyProgramId: "",
      enrollmentYear: 2024,
      totalClasses: 1,
      capacity: 30,
    },
  });

  useEffect(() => {
    if (isOpen) {
      form.reset({
        studyProgramId: "",
        enrollmentYear: 2024,
        totalClasses: 1,
        capacity: 30,
      });
    }
  }, [isOpen, form]);

  const totalClasses = form.watch("totalClasses");
  const previewClasses = Array.from(
    { length: Math.min(totalClasses || 0, 26) },
    (_, i) => String.fromCharCode(65 + i)
  ).join(", ");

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
                {t(academicClassManagementConfig.dialogs.bulkCreate.titleKey)}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {t(academicClassManagementConfig.dialogs.bulkCreate.descriptionKey)}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="studyProgramId">
              {t(academicClassManagementConfig.form.studyProgram.labelKey)}
            </Label>
            <Select
              value={form.watch("studyProgramId")}
              onValueChange={(value) => form.setValue("studyProgramId", value)}
              disabled={studyProgramsLoading}
            >
              <SelectTrigger className="w-full">
                <SelectValue
                  placeholder={t(
                    academicClassManagementConfig.form.studyProgram.placeholderKey
                  )}
                />
              </SelectTrigger>
              <SelectContent>
                {studyProgramOptions?.map((sp) => (
                  <SelectItem key={sp.id} value={sp.id}>
                    {sp.name}
                  </SelectItem>
                ))}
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
                {t(academicClassManagementConfig.form.enrollmentYear.labelKey)}
              </Label>
              <Input
                id="enrollmentYear"
                type="number"
                placeholder={t(
                  academicClassManagementConfig.form.enrollmentYear.placeholderKey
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
                  academicClassManagementConfig.form.capacity.placeholderKey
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
            <Label htmlFor="totalClasses">
              {t(academicClassManagementConfig.form.bulkCreate.totalClassesKey)}
            </Label>
            <Input
              id="totalClasses"
              type="number"
              min={1}
              max={26}
              {...form.register("totalClasses", {
                valueAsNumber: true,
              })}
            />
            {form.formState.errors.totalClasses && (
              <p className="text-sm text-destructive">
                {form.formState.errors.totalClasses.message}
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              {t(academicClassManagementConfig.form.bulkCreate.totalClassesHintKey)}
            </p>
            {totalClasses > 0 && (
              <p className="text-sm font-medium text-branding-dark">
                Preview: {previewClasses}
              </p>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-branding-dark"
            >
              {isLoading
                ? t(academicClassManagementConfig.form.savingText)
                : t(academicClassManagementConfig.form.saveButton)}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
