"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { Checkbox } from "@/components/ui/checkbox";
import { positionFormSchema, type PositionFormData } from "../schema/positionFormSchema";

interface PositionFormProps {
  defaultValues?: Partial<PositionFormData>;
  onSubmit: (data: PositionFormData) => void;
  isLoading?: boolean;
}

export function PositionForm({
  defaultValues,
  onSubmit,
  isLoading,
}: PositionFormProps) {
  const t = useTranslations();

  const form = useForm<PositionFormData>({
    resolver: zodResolver(positionFormSchema),
    defaultValues: defaultValues || {
      name: "",
      scopeType: "FACULTY",
      isSingleSeat: false,
    },
  });

  return (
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

      <div className="space-y-2">
        <Label htmlFor="scopeType">{t("position.form.scopeType.label")}</Label>
        <Select
          value={form.watch("scopeType")}
          onValueChange={(value) => form.setValue("scopeType", value as "FACULTY" | "STUDY_PROGRAM")}
        >
          <SelectTrigger>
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

      <div className="flex items-center gap-2">
        <Checkbox
          id="isSingleSeat"
          checked={form.watch("isSingleSeat")}
          onCheckedChange={(checked) => form.setValue("isSingleSeat", checked as boolean)}
        />
        <Label htmlFor="isSingleSeat" className="cursor-pointer">
          {t("position.form.isSingleSeat.label")}
        </Label>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="submit" disabled={isLoading} className="bg-branding-dark">
          {isLoading ? t("position.form.savingText") : t("position.form.saveButton")}
        </Button>
      </div>
    </form>
  );
}
