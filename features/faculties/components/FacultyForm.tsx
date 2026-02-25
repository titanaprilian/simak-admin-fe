"use client";

import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  facultyFormSchema,
  FacultyFormData,
} from "../schema/facultyFormSchema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { facultyManagementConfig } from "../config/facultyManagement";
import { useTranslations } from "@/lib/i18n/useTranslation";

interface FacultyFormProps {
  defaultValues?: FacultyFormData;
  onSubmit: (data: FacultyFormData) => void;
  isLoading?: boolean;
}

export function FacultyForm({
  defaultValues,
  onSubmit,
  isLoading,
}: FacultyFormProps) {
  const t = useTranslations();
  const formConfig = facultyManagementConfig.form;

  const form = useForm<FacultyFormData>({
    resolver: zodResolver(facultyFormSchema),
    defaultValues: defaultValues || {
      code: "",
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    if (defaultValues) {
      form.reset(defaultValues);
    }
  }, [JSON.stringify(defaultValues)]);

  const handleSubmit = (data: FacultyFormData) => {
    onSubmit(data);
  };

  return (
    <form
      onSubmit={form.handleSubmit(handleSubmit)}
      className="-mx-6 space-y-5 px-6"
    >
      <div className="space-y-2">
        <Label htmlFor="code" className="text-sm font-medium">
          {t(formConfig.code.labelKey)}
        </Label>
        <Input
          id="code"
          placeholder={t(formConfig.code.placeholderKey)}
          {...form.register("code")}
          disabled={isLoading}
        />
        {form.formState.errors.code && (
          <p className="text-sm text-destructive">
            {form.formState.errors.code.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="name" className="text-sm font-medium">
          {t(formConfig.name.labelKey)}
        </Label>
        <Input
          id="name"
          placeholder={t(formConfig.name.placeholderKey)}
          {...form.register("name")}
          disabled={isLoading}
        />
        {form.formState.errors.name && (
          <p className="text-sm text-destructive">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-sm font-medium">
          {t(formConfig.description.labelKey)}
        </Label>
        <Input
          id="description"
          placeholder={t(formConfig.description.placeholderKey)}
          {...form.register("description")}
          disabled={isLoading}
        />
        {form.formState.errors.description && (
          <p className="text-sm text-destructive">
            {form.formState.errors.description.message}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            form.reset(defaultValues || { code: "", name: "", description: "" })
          }
          disabled={isLoading}
        >
          {t(formConfig.resetButton)}
        </Button>
        <Button type="submit" disabled={isLoading} className="bg-branding-dark">
          {isLoading ? (
            <>
              <Spinner className="mr-2 h-4 w-4" />
              {t(formConfig.savingText)}
            </>
          ) : (
            t(formConfig.saveButton)
          )}
        </Button>
      </div>
    </form>
  );
}
