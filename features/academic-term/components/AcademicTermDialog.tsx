"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "@/lib/i18n/useTranslation";
import { useI18n } from "@/app/providers/I18nProvider";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { enUS, es, id } from "date-fns/locale";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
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
import { Calendar } from "@/components/ui/calendar";
import { Calendar as CalendarIcon, Info } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { academicTermManagementConfig } from "../config/academicTermManagement";
import type { AcademicTerm } from "../types/academicTerm";
import { useFetchAcademicTermById } from "../hooks/useAcademicTermManagement";
import {
  AcademicTermFormInput,
  AcademicTermFormOutput,
  academicTermFormSchema,
  type AcademicTermFormData,
} from "../schema/academicTermFormSchema";

type AcademicTermDialogMode = "create" | "edit" | "view";

interface AcademicTermDialogProps {
  isOpen: boolean;
  mode: AcademicTermDialogMode;
  selectedAcademicTerm: AcademicTerm | null;
  onClose: () => void;
  onSubmit: (data: AcademicTermFormOutput) => void;
  isLoading?: boolean;
}

export function AcademicTermDialog({
  isOpen,
  mode,
  selectedAcademicTerm,
  onClose,
  onSubmit,
  isLoading,
}: AcademicTermDialogProps) {
  const t = useTranslations();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { data: academicTermData, isLoading: academicClassLoading } =
    useFetchAcademicTermById(
      (mode === "view" || mode === "edit") && selectedAcademicTerm
        ? selectedAcademicTerm.id
        : null,
    );

  const dialogTitles: Record<AcademicTermDialogMode, string> = {
    create: academicTermManagementConfig.dialogs.add.titleKey,
    edit: academicTermManagementConfig.dialogs.edit.titleKey,
    view: academicTermManagementConfig.dialogs.view.titleKey,
  };

  const dialogDescriptions: Record<AcademicTermDialogMode, string> = {
    create: academicTermManagementConfig.dialogs.add.descriptionKey,
    edit: academicTermManagementConfig.dialogs.edit.descriptionKey,
    view: academicTermManagementConfig.dialogs.view.descriptionKey,
  };

  const isViewLoading = mode === "view" && academicClassLoading;
  const isEditLoading = mode === "edit" && academicClassLoading;
  const isFormLoading = isLoading || isEditLoading;

  const getInitialValues = (): AcademicTermFormData => {
    if (academicTermData) {
      return {
        academicYear: academicTermData.academicYear,
        termType: academicTermData.termType,
        termOrder: academicTermData.termOrder,
        startDate: academicTermData.startDate,
        endDate: academicTermData.endDate,
        isActive: academicTermData.isActive,
      };
    }
    if (selectedAcademicTerm && mode === "edit") {
      return {
        academicYear: selectedAcademicTerm.academicYear,
        termType: selectedAcademicTerm.termType,
        termOrder: selectedAcademicTerm.termOrder,
        startDate: selectedAcademicTerm.startDate,
        endDate: selectedAcademicTerm.endDate,
        isActive: selectedAcademicTerm.isActive,
      };
    }
    return {
      academicYear: "",
      termType: "GANJIL",
      termOrder: undefined,
      startDate: "",
      endDate: "",
      isActive: false,
    };
  };

  const form = useForm<AcademicTermFormInput, any, AcademicTermFormOutput>({
    resolver: zodResolver(academicTermFormSchema),
    defaultValues: getInitialValues(),
  });

  const { locale } = useI18n();
  const localeMap: Record<string, typeof enUS> = {
    en: enUS,
    es: es,
    id: id,
  };

  const dateFnsLocale = localeMap[locale] || enUS;
  const currentYear = new Date().getFullYear();
  const fromYear = currentYear - 10;
  const toYear = currentYear + 10;

  const selectedStartDate =
    form.watch("startDate") && form.watch("startDate") !== ""
      ? new Date(form.watch("startDate"))
      : undefined;

  const selectedEndDate =
    form.watch("endDate") && form.watch("endDate") !== ""
      ? new Date(form.watch("endDate"))
      : undefined;

  useEffect(() => {
    if (isOpen) {
      form.reset(getInitialValues());
    }
  }, [isOpen, academicTermData, selectedAcademicTerm, form]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px]">
        <DialogHeader className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-branding-dark">
              <academicTermManagementConfig.avatarIcon className="h-5 w-5 text-white" />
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
                    <academicTermManagementConfig.avatarIcon className="h-7 w-7 text-white" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-base font-semibold">
                      {academicTermData?.academicYear ||
                        selectedAcademicTerm?.academicYear}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {academicTermData?.termType === "GANJIL"
                        ? t(academicTermManagementConfig.termTypes.GANJIL)
                        : t(academicTermManagementConfig.termTypes.GENAP)}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border">
                  {academicTermManagementConfig.viewFields.map(
                    (field, index) => {
                      let value: string = "";

                      switch (field.value) {
                        case "academicYear":
                          value =
                            academicTermData?.academicYear ||
                            selectedAcademicTerm?.academicYear ||
                            "-";
                          break;
                        case "termType":
                          value =
                            academicTermData?.termType === "GANJIL"
                              ? t(academicTermManagementConfig.termTypes.GANJIL)
                              : t(academicTermManagementConfig.termTypes.GENAP);
                          break;
                        case "termOrder":
                          value = String(
                            academicTermData?.termOrder ||
                              selectedAcademicTerm?.termOrder ||
                              "-",
                          );
                          break;
                        case "startDate":
                          value = academicTermData?.startDate
                            ? new Date(
                                academicTermData.startDate,
                              ).toLocaleDateString()
                            : selectedAcademicTerm?.startDate
                              ? new Date(
                                  selectedAcademicTerm.startDate,
                                ).toLocaleDateString()
                              : "-";
                          break;
                        case "endDate":
                          value = academicTermData?.endDate
                            ? new Date(
                                academicTermData.endDate,
                              ).toLocaleDateString()
                            : selectedAcademicTerm?.endDate
                              ? new Date(
                                  selectedAcademicTerm.endDate,
                                ).toLocaleDateString()
                              : "-";
                          break;
                        case "isActive":
                          value =
                            academicTermData?.isActive ||
                            selectedAcademicTerm?.isActive
                              ? "Active"
                              : "Inactive";
                          break;
                      }

                      const FieldIcon = field.icon;

                      return (
                        <div
                          key={field.labelKey}
                          className={`flex items-center gap-3 px-3 py-2.5 ${
                            index !==
                            academicTermManagementConfig.viewFields.length - 1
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
                    },
                  )}
                </div>

                <div className="text-[10px] text-muted-foreground space-y-0.5">
                  <p>
                    Created:{" "}
                    {new Date(
                      academicTermData?.createdAt ||
                        selectedAcademicTerm?.createdAt ||
                        "",
                    ).toLocaleString()}
                  </p>
                  {(academicTermData?.updatedAt ||
                    selectedAcademicTerm?.updatedAt) && (
                    <p>
                      Last Updated:{" "}
                      {new Date(
                        academicTermData?.updatedAt ||
                          selectedAcademicTerm?.updatedAt ||
                          "",
                      ).toLocaleString()}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        ) : (
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="academicYear">
                  {t(academicTermManagementConfig.form.academicYear.labelKey)}
                </Label>
                <Input
                  id="academicYear"
                  placeholder={t(
                    academicTermManagementConfig.form.academicYear
                      .placeholderKey,
                  )}
                  {...form.register("academicYear")}
                />
                {form.formState.errors.academicYear && (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.academicYear.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="termType">
                  {t(academicTermManagementConfig.form.termType.labelKey)}
                </Label>
                <Select
                  value={form.watch("termType")}
                  onValueChange={(value: "GANJIL" | "GENAP") =>
                    form.setValue("termType", value)
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue
                      placeholder={t(
                        academicTermManagementConfig.form.termType
                          .placeholderKey,
                      )}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GANJIL">
                      {t(academicTermManagementConfig.termTypes.GANJIL)}
                    </SelectItem>
                    <SelectItem value="GENAP">
                      {t(academicTermManagementConfig.termTypes.GENAP)}
                    </SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.termType && (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.termType.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-1">
                  <Label htmlFor="termOrder">
                    {t(academicTermManagementConfig.form.termOrder.labelKey)}
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="h-3 w-3 cursor-help text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent side="right" className="max-w-[200px]">
                      <p>
                        {t(
                          academicTermManagementConfig.form.termOrder
                            .tooltipKey,
                        )}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="termOrder"
                  type="number"
                  placeholder={t(
                    academicTermManagementConfig.form.termOrder.placeholderKey,
                  )}
                  {...form.register("termOrder")}
                />
                {form.formState.errors.termOrder && (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.termOrder.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-1">
                  <Label htmlFor="isActive">
                    {t(academicTermManagementConfig.form.isActive.labelKey)}
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="h-3 w-3 cursor-help text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent side="right" className="max-w-[200px]">
                      <p>
                        {t(academicTermManagementConfig.form.activeWarningKey)}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Select
                  value={form.watch("isActive") ? "true" : "false"}
                  onValueChange={(value: string) =>
                    form.setValue("isActive", value === "true")
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">
                      {t(academicTermManagementConfig.table.isActiveValueKey)}
                    </SelectItem>
                    <SelectItem value="false">
                      {t(academicTermManagementConfig.table.isInactiveValueKey)}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <Label htmlFor="startDate">
                  {t(academicTermManagementConfig.form.startDate.labelKey)}
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={`w-full justify-start text-left font-normal ${
                        !form.watch("startDate") ? "text-muted-foreground" : ""
                      }`}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {form.watch("startDate") && form.watch("startDate") !== ""
                        ? format(new Date(form.watch("startDate")), "PPP", {
                            locale: dateFnsLocale,
                          })
                        : t(
                            academicTermManagementConfig.form.startDate
                              .placeholderKey,
                          )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      locale={dateFnsLocale}
                      captionLayout="dropdown"
                      fromYear={fromYear}
                      toYear={toYear}
                      mode="single"
                      selected={selectedStartDate}
                      defaultMonth={selectedStartDate}
                      onSelect={(date) => {
                        if (date) {
                          form.setValue(
                            "startDate",
                            format(date, "yyyy-MM-dd"),
                          );
                        }
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                {form.formState.errors.startDate && (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.startDate.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="endDate">
                  {t(academicTermManagementConfig.form.endDate.labelKey)}
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={`w-full justify-start text-left font-normal ${
                        !form.watch("endDate") ? "text-muted-foreground" : ""
                      }`}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {form.watch("endDate") && form.watch("endDate") !== ""
                        ? format(new Date(form.watch("endDate")), "PPP", {
                            locale: dateFnsLocale,
                          })
                        : t(
                            academicTermManagementConfig.form.endDate
                              .placeholderKey,
                          )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      locale={dateFnsLocale}
                      captionLayout="dropdown"
                      fromYear={fromYear}
                      toYear={toYear}
                      mode="single"
                      selected={selectedEndDate}
                      defaultMonth={selectedEndDate}
                      onSelect={(date) => {
                        if (date) {
                          form.setValue("endDate", format(date, "yyyy-MM-dd"));
                        }
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                {form.formState.errors.endDate && (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.endDate.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="submit"
                disabled={isFormLoading}
                className="bg-branding-dark"
              >
                {isFormLoading
                  ? t(academicTermManagementConfig.form.savingText)
                  : t(academicTermManagementConfig.form.saveButton)}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
