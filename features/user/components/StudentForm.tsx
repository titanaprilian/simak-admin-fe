"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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

interface StudentFormProps {
  defaultValues?: Partial<StudentFormData>;
  onSubmit: (data: StudentFormData) => void;
  isLoading?: boolean;
}

export function StudentForm({
  defaultValues,
  onSubmit,
  isLoading,
}: StudentFormProps) {
  const t = useTranslations();

  const form = useForm<StudentFormData>({
    resolver: zodResolver(studentFormSchema),
    defaultValues: defaultValues || {
      name: "",
      email: "",
      phoneNumber: "",
      address: "",
      birthYear: new Date().getFullYear() - 18,
      cityBirth: "",
      gender: "male",
      generation: new Date().getFullYear(),
      jenis: "reguler",
      kelas: "",
      semester: 1,
      isActive: true,
    },
  });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
