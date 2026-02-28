"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "@/lib/i18n/useTranslation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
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
import { studentFormSchema, type StudentFormData } from "../schema/studentFormSchema";
import { Role, StudyProgramOption } from "../types";

interface StudentFormProps {
  defaultValues?: Partial<StudentFormData>;
  onSubmit: (data: StudentFormData) => void;
  isLoading?: boolean;
  roles?: Role[];
  studyProgramOptions?: StudyProgramOption[];
  isLoadingStudyPrograms?: boolean;
}

export function StudentForm({
  defaultValues,
  onSubmit,
  isLoading,
  roles = [],
  studyProgramOptions = [],
  isLoadingStudyPrograms,
}: StudentFormProps) {
  const t = useTranslations();
  const isEditMode = !!defaultValues;
  const [showPassword, setShowPassword] = useState(false);
  const isSubmittingRef = useRef(false);

  const defaultRoleId = roles.find((r) => r.name === "Mahasiswa")?.id || "";

  const form = useForm<StudentFormData>({
    resolver: zodResolver(studentFormSchema),
    defaultValues: defaultValues || {
      loginId: "",
      password: "",
      name: "",
      email: "",
      phoneNumber: "",
      address: "",
      birthYear: new Date().getFullYear() - 18,
      cityBirth: "",
      gender: "male" as const,
      generation: new Date().getFullYear(),
      yearOfEntry: new Date().getFullYear(),
      jenis: "reguler" as const,
      kelas: "",
      semester: 1,
      roleId: defaultRoleId,
      studyProgramId: "",
      isActive: true,
    },
  });

  const defaultValuesRef = useRef(defaultValues);

  useEffect(() => {
    if (!isSubmittingRef.current && defaultValues && defaultValuesRef.current !== defaultValues) {
      defaultValuesRef.current = defaultValues;
      form.reset(defaultValues);
    }
  }, [defaultValues, form]);

  useEffect(() => {
    if (!isEditMode && defaultRoleId && !form.getValues("roleId")) {
      form.setValue("roleId", defaultRoleId);
    }
  }, [defaultRoleId, isEditMode, form]);

  const handleSubmit = (data: StudentFormData) => {
    isSubmittingRef.current = true;
    onSubmit(data);
  };

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="loginId">{t("user.student.form.nim.label")}</Label>
        <Input
          id="loginId"
          placeholder={t("user.student.form.nim.placeholder")}
          {...form.register("loginId")}
        />
        {form.formState.errors.loginId && (
          <p className="text-sm text-destructive">{form.formState.errors.loginId.message}</p>
        )}
      </div>

      {!isEditMode && (
        <div className="space-y-2">
          <Label htmlFor="password">{t("user.student.form.password.label")}</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder={t("user.student.form.password.placeholder")}
              {...form.register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {form.formState.errors.password && (
            <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>
          )}
          <p className="text-xs text-muted-foreground">
            {t("user.student.form.password.hint")}
          </p>
        </div>
      )}

      {isEditMode && (
        <div className="space-y-2">
          <Label htmlFor="password">{t("user.student.form.password.label")}</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder={t("user.student.form.password.placeholderEdit")}
              {...form.register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {form.formState.errors.password && (
            <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>
          )}
          <p className="text-xs text-muted-foreground">
            {t("user.student.form.password.hintEdit")}
          </p>
        </div>
      )}

      <input type="hidden" {...form.register("roleId")} value={form.watch("roleId")} />

      <div className="space-y-2">
        <Label htmlFor="name">{t("user.student.form.name.label")}</Label>
        <Input
          id="name"
          placeholder={t("user.student.form.name.placeholder")}
          {...form.register("name")}
        />
        {form.formState.errors.name && (
          <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">{t("user.student.form.email.label")}</Label>
        <Input
          id="email"
          type="email"
          placeholder={t("user.student.form.email.placeholder")}
          {...form.register("email")}
        />
        {form.formState.errors.email && (
          <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phoneNumber">{t("user.student.form.phoneNumber.label")}</Label>
        <Input
          id="phoneNumber"
          placeholder={t("user.student.form.phoneNumber.placeholder")}
          {...form.register("phoneNumber")}
        />
        {form.formState.errors.phoneNumber && (
          <p className="text-sm text-destructive">{form.formState.errors.phoneNumber.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">{t("user.student.form.address.label")}</Label>
        <Input
          id="address"
          placeholder={t("user.student.form.address.placeholder")}
          {...form.register("address")}
        />
        {form.formState.errors.address && (
          <p className="text-sm text-destructive">{form.formState.errors.address.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="birthYear">{t("user.student.form.birthYear.label")}</Label>
          <Input
            id="birthYear"
            type="number"
            placeholder={t("user.student.form.birthYear.placeholder")}
            {...form.register("birthYear")}
          />
          {form.formState.errors.birthYear && (
            <p className="text-sm text-destructive">{form.formState.errors.birthYear.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="cityBirth">{t("user.student.form.cityBirth.label")}</Label>
          <Input
            id="cityBirth"
            placeholder={t("user.student.form.cityBirth.placeholder")}
            {...form.register("cityBirth")}
          />
          {form.formState.errors.cityBirth && (
            <p className="text-sm text-destructive">{form.formState.errors.cityBirth.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="gender">{t("user.student.form.gender.label")}</Label>
          <Select
            value={form.watch("gender")}
            onValueChange={(value) => form.setValue("gender", value as "male" | "female")}
          >
            <SelectTrigger>
              <SelectValue placeholder={t("user.student.form.gender.placeholder")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">{t("user.student.form.gender.male")}</SelectItem>
              <SelectItem value="female">{t("user.student.form.gender.female")}</SelectItem>
            </SelectContent>
          </Select>
          {form.formState.errors.gender && (
            <p className="text-sm text-destructive">{form.formState.errors.gender.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="generation">{t("user.student.form.generation.label")}</Label>
          <Input
            id="generation"
            type="number"
            placeholder={t("user.student.form.generation.placeholder")}
            {...form.register("generation")}
          />
          {form.formState.errors.generation && (
            <p className="text-sm text-destructive">{form.formState.errors.generation.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="yearOfEntry">{t("user.student.form.yearOfEntry.label")}</Label>
          <Input
            id="yearOfEntry"
            type="number"
            placeholder={t("user.student.form.yearOfEntry.placeholder")}
            {...form.register("yearOfEntry")}
          />
          {form.formState.errors.yearOfEntry && (
            <p className="text-sm text-destructive">{form.formState.errors.yearOfEntry.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="yearOfEntry">{t("user.student.form.yearOfEntry.label")}</Label>
          <Input
            id="yearOfEntry"
            type="text"
            placeholder={t("user.student.form.yearOfEntry.placeholder")}
            {...form.register("yearOfEntry")}
          />
          {form.formState.errors.yearOfEntry && (
            <p className="text-sm text-destructive">{form.formState.errors.yearOfEntry.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="studyProgramId">{t("user.student.form.studyProgramId.label")}</Label>
          <Select
            value={form.watch("studyProgramId")}
            onValueChange={(value) => form.setValue("studyProgramId", value)}
            disabled={isLoadingStudyPrograms}
          >
            <SelectTrigger>
              <SelectValue placeholder={t("user.student.form.studyProgramId.placeholder")} />
            </SelectTrigger>
            <SelectContent>
              {studyProgramOptions.map((sp) => (
                <SelectItem key={sp.id} value={sp.id}>
                  {sp.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {form.formState.errors.studyProgramId && (
            <p className="text-sm text-destructive">{form.formState.errors.studyProgramId.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="jenis">{t("user.student.form.jenis.label")}</Label>
          <Select
            value={form.watch("jenis")}
            onValueChange={(value) => form.setValue("jenis", value as "reguler" | "reguler_transfer")}
          >
            <SelectTrigger>
              <SelectValue placeholder={t("user.student.form.jenis.placeholder")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="reguler">{t("user.student.form.jenis.reguler")}</SelectItem>
              <SelectItem value="reguler_transfer">{t("user.student.form.jenis.reguler_transfer")}</SelectItem>
            </SelectContent>
          </Select>
          {form.formState.errors.jenis && (
            <p className="text-sm text-destructive">{form.formState.errors.jenis.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="kelas">{t("user.student.form.kelas.label")}</Label>
          <Input
            id="kelas"
            placeholder={t("user.student.form.kelas.placeholder")}
            {...form.register("kelas")}
          />
          {form.formState.errors.kelas && (
            <p className="text-sm text-destructive">{form.formState.errors.kelas.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="semester">{t("user.student.form.semester.label")}</Label>
        <Select
          value={String(form.watch("semester"))}
          onValueChange={(value) => form.setValue("semester", parseInt(value))}
        >
          <SelectTrigger>
            <SelectValue placeholder={t("user.student.form.semester.placeholder")} />
          </SelectTrigger>
          <SelectContent>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((s) => (
              <SelectItem key={s} value={String(s)}>
                Semester {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {form.formState.errors.semester && (
          <p className="text-sm text-destructive">{form.formState.errors.semester.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="isActive">{t("user.student.form.isActive.label")}</Label>
        <Select
          value={form.watch("isActive") ? "true" : "false"}
          onValueChange={(value) => form.setValue("isActive", value === "true")}
        >
          <SelectTrigger>
            <SelectValue placeholder={t("user.student.form.isActive.label")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="true">{t("user.student.form.isActive.active")}</SelectItem>
            <SelectItem value="false">{t("user.student.form.isActive.inactive")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="submit" disabled={isLoading} className="bg-branding-dark">
          {isLoading ? t("user.student.form.savingText") : t("user.student.form.saveButton")}
        </Button>
      </div>
    </form>
  );
}
