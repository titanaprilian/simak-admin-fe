"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  studyProgramFormSchema,
  StudyProgramFormData,
} from "../schema/studyProgramFormSchema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { studyProgramManagementConfig } from "../config/studyProgramManagement";
import { useTranslations } from "@/lib/i18n/useTranslation";
import { FacultyOption, EducationalProgramOption } from "../types";

interface StudyProgramFormProps {
  defaultValues?: StudyProgramFormData;
  onSubmit: (data: StudyProgramFormData) => void;
  isLoading?: boolean;
  facultyOptions?: FacultyOption[];
  isLoadingFaculties?: boolean;
  educationalProgramOptions?: EducationalProgramOption[];
  isLoadingEducationalPrograms?: boolean;
}

export function StudyProgramForm({
  defaultValues,
  onSubmit,
  isLoading,
  facultyOptions = [],
  isLoadingFaculties,
  educationalProgramOptions = [],
  isLoadingEducationalPrograms,
}: StudyProgramFormProps) {
  const t = useTranslations();
  const formConfig = studyProgramManagementConfig.form;

  const form = useForm<StudyProgramFormData>({
    resolver: zodResolver(studyProgramFormSchema),
    defaultValues: defaultValues || {
      facultyId: "",
      educationalProgramId: "",
      code: "",
      name: "",
      description: "",
    },
  });
  const selectedFacultyId = form.watch("facultyId");
  const codeValue = form.watch("code");
  const selectedFacultyCode =
    facultyOptions.find((faculty) => faculty.id === selectedFacultyId)?.code ||
    "";

  const getSuffixFromCode = (code: string, facultyCode: string): string => {
    if (!facultyCode || !code) return code;
    if (code.startsWith(facultyCode)) {
      return code.slice(facultyCode.length);
    }
    return code;
  };

  useEffect(() => {
    if (defaultValues && facultyOptions.length > 0) {
      const currentFaculty = facultyOptions.find(
        (f) => f.id === defaultValues.facultyId,
      );
      
      const valuesToSet = { ...defaultValues };
      
      if (currentFaculty && defaultValues.code) {
        valuesToSet.code = getSuffixFromCode(defaultValues.code, currentFaculty.code);
      }
      
      form.reset(valuesToSet);
    }
  }, [JSON.stringify(defaultValues), facultyOptions.length]);

  useEffect(() => {
    if (defaultValues?.code && selectedFacultyId && selectedFacultyCode && codeValue) {
      const originalFaculty = facultyOptions.find(
        (f) => f.id === defaultValues.facultyId,
      );
      if (originalFaculty && selectedFacultyCode !== originalFaculty.code) {
        const suffix = getSuffixFromCode(codeValue, originalFaculty.code);
        if (suffix !== codeValue) {
          form.setValue("code", suffix, { shouldValidate: false });
        }
      }
    }
  }, [selectedFacultyId]);

  const handleSubmit = (data: StudyProgramFormData) => {
    onSubmit(data);
  };

  return (
    <form
      onSubmit={form.handleSubmit(handleSubmit)}
      className="-mx-6 space-y-5 px-6"
    >
      <div className="space-y-2">
        <Label htmlFor="facultyId" className="text-sm font-medium">
          {t(formConfig.faculty.labelKey)}
        </Label>
        <Select
          value={form.watch("facultyId")}
          onValueChange={(value) =>
            form.setValue(
              "facultyId",
              value as StudyProgramFormData["facultyId"],
            )
          }
          disabled={isLoading || isLoadingFaculties}
        >
          <SelectTrigger className="h-10 w-full">
            <SelectValue placeholder={t(formConfig.faculty.placeholderKey)} />
          </SelectTrigger>
          <SelectContent>
            {facultyOptions.map((faculty) => (
              <SelectItem key={faculty.id} value={faculty.id}>
                {faculty.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {form.formState.errors.facultyId && (
          <p className="text-sm text-destructive">
            {form.formState.errors.facultyId.message}
          </p>
        )}
      </div>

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
        {selectedFacultyCode && !form.formState.errors.code && (
          <p className="text-xs text-muted-foreground">
            {t(formConfig.code.hintKey, {
              code: `${selectedFacultyCode}${(codeValue || "").trim()}`,
            })}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
          <Label htmlFor="educationalProgramId" className="text-sm font-medium">
            {t(formConfig.educationalProgram.labelKey)}
          </Label>
          <Select
            {...form.register("educationalProgramId")}
            value={form.watch("educationalProgramId")}
            onValueChange={(value) =>
              form.setValue(
                "educationalProgramId",
                value as StudyProgramFormData["educationalProgramId"],
              )
            }
            disabled={isLoading || isLoadingEducationalPrograms}
          >
            <SelectTrigger className="h-10 w-full">
              <SelectValue
                placeholder={t(formConfig.educationalProgram.placeholderKey)}
              />
            </SelectTrigger>
            <SelectContent>
              {educationalProgramOptions.map((program) => (
                <SelectItem key={program.id} value={program.id}>
                  {program.name} - {program.level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {form.formState.errors.educationalProgramId && (
            <p className="text-sm text-destructive">
              {form.formState.errors.educationalProgramId.message}
            </p>
          )}
        </div>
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
            form.reset(
              defaultValues || {
                facultyId: "",
                code: "",
                name: "",
                description: "",
              },
            )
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
