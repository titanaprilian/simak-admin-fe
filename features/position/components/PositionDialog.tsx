"use client";

import { useEffect } from "react";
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
import { positionManagementConfig } from "../config/positionManagement";
import type { Position } from "../types/position";
import type { PositionFormData } from "../schema/positionFormSchema";
import { useFetchPositionById } from "../hooks/usePosition";
import { positionFormSchema } from "../schema/positionFormSchema";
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

type PositionDialogMode = "add" | "edit" | "view";

interface PositionDialogProps {
  isOpen: boolean;
  mode: PositionDialogMode;
  selectedPosition: Position | null;
  onClose: () => void;
  onSubmit: (data: PositionFormData) => void;
  isLoading?: boolean;
}

export function PositionDialog({
  isOpen,
  mode,
  selectedPosition,
  onClose,
  onSubmit,
  isLoading,
}: PositionDialogProps) {
  const t = useTranslations();

  const { data: positionData, isLoading: positionLoading } = useFetchPositionById(
    (mode === "view" || mode === "edit") && selectedPosition ? selectedPosition.id : null
  );

  const dialogTitles: Record<PositionDialogMode, string> = {
    add: "position.add.title",
    edit: "position.edit.title",
    view: "position.view.title",
  };

  const dialogDescriptions: Record<PositionDialogMode, string> = {
    add: "position.add.description",
    edit: "position.edit.description",
    view: "position.view.description",
  };

  const isViewLoading = mode === "view" && positionLoading;
  const isEditLoading = mode === "edit" && positionLoading;
  const isFormLoading = isLoading || isEditLoading;

  const getInitialValues = (): PositionFormData => {
    if (positionData) {
      return {
        name: positionData.name,
        scopeType: positionData.scopeType,
        isSingleSeat: positionData.isSingleSeat,
      };
    }
    if (selectedPosition) {
      return {
        name: selectedPosition.name,
        scopeType: selectedPosition.scopeType,
        isSingleSeat: selectedPosition.isSingleSeat,
      };
    }
    return {
      name: "",
      scopeType: "FACULTY",
      isSingleSeat: true,
    };
  };

  const form = useForm<PositionFormData>({
    resolver: zodResolver(positionFormSchema),
    defaultValues: getInitialValues(),
  });

  useEffect(() => {
    if (isOpen) {
      form.reset(getInitialValues());
    }
  }, [isOpen, positionData, selectedPosition, form]);

  const getScopeTypeLabel = (scopeType: string) => {
    if (scopeType === "FACULTY") return t("position.form.scopeType.faculty");
    if (scopeType === "STUDY_PROGRAM") return t("position.form.scopeType.studyProgram");
    return scopeType;
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px]">
        <DialogHeader className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-branding-dark">
              <positionManagementConfig.avatarIcon className="h-5 w-5 text-white" />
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
          <div className="space-y-4 rounded-lg border p-4">
            {isViewLoading ? (
              <div className="space-y-2">
                <div className="h-4 w-1/3 animate-pulse rounded bg-muted" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
              </div>
            ) : (
              <>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t("position.fields.name")}</p>
                  <p className="font-medium">{positionData?.name || selectedPosition?.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t("position.fields.scopeType")}</p>
                  <p className="font-medium">
                    {getScopeTypeLabel(positionData?.scopeType || selectedPosition?.scopeType || "")}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t("position.fields.isSingleSeat")}</p>
                  <p className="font-medium">
                    {(positionData?.isSingleSeat || selectedPosition?.isSingleSeat)
                      ? t("common.yes")
                      : t("common.no")}
                  </p>
                </div>
              </>
            )}
          </div>
        ) : (
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">{t("position.form.name.label")}</Label>
              <Input
                id="name"
                placeholder={t("position.form.name.placeholder")}
                {...form.register("name")}
              />
              {form.formState.errors.name && (
                <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <Label htmlFor="scopeType">{t("position.form.scopeType.label")}</Label>
                <Select
                  value={form.watch("scopeType")}
                  onValueChange={(value) => form.setValue("scopeType", value as "FACULTY" | "STUDY_PROGRAM")}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={t("position.form.scopeType.placeholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FACULTY">{t("position.form.scopeType.faculty")}</SelectItem>
                    <SelectItem value="STUDY_PROGRAM">{t("position.form.scopeType.studyProgram")}</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.scopeType && (
                  <p className="text-sm text-destructive">{form.formState.errors.scopeType.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="isSingleSeat">{t("position.form.isSingleSeat.label")}</Label>
                <Select
                  value={form.watch("isSingleSeat") ? "true" : "false"}
                  onValueChange={(value) => form.setValue("isSingleSeat", value === "true")}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={t("position.form.isSingleSeat.label")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">{t("common.yes")}</SelectItem>
                    <SelectItem value="false">{t("common.no")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button type="submit" disabled={isFormLoading} className="bg-branding-dark">
                {isFormLoading ? t("position.form.savingText") : t("position.form.saveButton")}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
