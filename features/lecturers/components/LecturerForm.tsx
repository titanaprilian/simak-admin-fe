"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  lecturerFormSchema,
  LecturerFormData,
} from "../schema/lecturerFormSchema";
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
import { lecturerManagementConfig } from "../config/lecturerManagement";
import { useTranslations } from "@/lib/i18n/useTranslation";
import { FacultyOption, StudyProgramOption } from "../types";
import { useFetchUserOptions } from "../hooks/useLecturer";
import { cn } from "@/lib/utils";
import { Role } from "@/features/user/types";

interface LecturerFormProps {
  defaultValues?: LecturerFormData;
  onSubmit: (data: LecturerFormData) => void;
  isLoading?: boolean;
  isAddMode?: boolean;
  studyProgramOptions?: StudyProgramOption[];
  isLoadingStudyPrograms?: boolean;
  facultyOptions?: FacultyOption[];
  isLoadingFaculties?: boolean;
  selectedFacultyId?: string;
  onFacultyChange?: (facultyId: string) => void;
  showFacultySelector?: boolean;
  forceStudyProgramId?: string;
  roles?: Role[];
  isLoadingRoles?: boolean;
}

const EMPTY_VALUES: LecturerFormData = {
  userId: "",
  fullName: "",
  gender: "MALE",
  studyProgramId: "",
  nidn: "",
};

export function LecturerForm({
  defaultValues,
  onSubmit,
  isLoading,
  isAddMode,
  studyProgramOptions = [],
  isLoadingStudyPrograms,
  facultyOptions = [],
  isLoadingFaculties,
  selectedFacultyId,
  onFacultyChange,
  showFacultySelector,
  forceStudyProgramId,
  roles = [],
  isLoadingRoles,
}: LecturerFormProps) {
  const t = useTranslations();
  const formConfig = lecturerManagementConfig.form;
  const [userSearch, setUserSearch] = useState("");
  const [debouncedUserSearch, setDebouncedUserSearch] = useState("");
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const form = useForm<LecturerFormData>({
    resolver: zodResolver(lecturerFormSchema),
    mode: "onTouched",
    defaultValues: defaultValues || EMPTY_VALUES,
  });
  const selectedUserId = form.watch("userId");

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedUserSearch(userSearch.trim());
    }, 400);

    return () => clearTimeout(timeout);
  }, [userSearch]);

  const { data: fetchedUserOptions = [], isLoading: userOptionsLoading } =
    useFetchUserOptions(debouncedUserSearch, true);

  const userOptions = useMemo(() => {
    if (!selectedUserId) return fetchedUserOptions;

    const exists = fetchedUserOptions.some((user) => user.id === selectedUserId);
    if (exists) return fetchedUserOptions;

    return [
      ...fetchedUserOptions,
      {
        id: selectedUserId,
        loginId: selectedUserId,
        email: "",
      },
    ];
  }, [fetchedUserOptions, selectedUserId]);

  useEffect(() => {
    if (defaultValues) {
      form.reset(defaultValues);
    }
  }, [defaultValues?.userId, defaultValues?.fullName, defaultValues?.gender, defaultValues?.studyProgramId, defaultValues?.nidn]);

  useEffect(() => {
    if (!selectedUserId || userSearch) return;

    const selectedUser = userOptions.find((user) => user.id === selectedUserId);
    if (selectedUser) {
      setUserSearch(
        `${selectedUser.loginId}${selectedUser.email ? ` (${selectedUser.email})` : ""}`,
      );
    }
  }, [selectedUserId, userOptions, userSearch]);

  useEffect(() => {
    if (!showFacultySelector) return;

    form.setValue("studyProgramId", "");
  }, [selectedFacultyId]);

  useEffect(() => {
    if (!forceStudyProgramId) return;

    form.setValue("studyProgramId", forceStudyProgramId, {
      shouldDirty: false,
    });
  }, [forceStudyProgramId]);

  const isStudyProgramDisabled =
    isLoading ||
    isLoadingStudyPrograms ||
    Boolean(forceStudyProgramId) ||
    (showFacultySelector && !selectedFacultyId);

  const submitHandler = (data: LecturerFormData) => {
    onSubmit({
      ...data,
      studyProgramId: forceStudyProgramId || data.studyProgramId,
    });
  };

  return (
    <form
      onSubmit={form.handleSubmit(submitHandler)}
      className="-mx-6 space-y-5 px-6"
    >
      {isAddMode ? (
        <>
          <div className="space-y-2">
            <Label htmlFor="loginId" className="text-sm font-medium">
              {t("user.form.nik.label")}
            </Label>
            <Input
              id="loginId"
              placeholder={t("user.form.nik.placeholder")}
              {...form.register("loginId")}
              disabled={isLoading}
            />
            {form.formState.errors.loginId && (
              <p className="text-sm text-destructive">
                {form.formState.errors.loginId.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              {t("user.form.email.label")}
            </Label>
            <Input
              id="email"
              type="email"
              placeholder={t("user.form.email.placeholder")}
              {...form.register("email")}
              disabled={isLoading}
            />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium">
              {t("user.form.password.label")}
            </Label>
            <Input
              id="password"
              type="password"
              placeholder={t("user.form.password.placeholder")}
              {...form.register("password")}
              disabled={isLoading}
            />
            {form.formState.errors.password && (
              <p className="text-sm text-destructive">
                {form.formState.errors.password.message}
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              {t("user.form.password.hintNew")}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="roleId" className="text-sm font-medium">
              {t("user.form.role.label")}
            </Label>
            <Select
              value={form.watch("roleId")}
              onValueChange={(value) =>
                form.setValue("roleId", value, { shouldValidate: false })
              }
              disabled={isLoading || isLoadingRoles}
            >
              <SelectTrigger className="h-10 w-full">
                <SelectValue placeholder={t("user.form.role.placeholder")} />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.id} value={role.id}>
                    {role.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.formState.errors.roleId && (
              <p className="text-sm text-destructive">
                {form.formState.errors.roleId.message}
              </p>
            )}
          </div>
        </>
      ) : (
        <div className="space-y-2">
          <Label htmlFor="userId" className="text-sm font-medium">
            {t(formConfig.user.labelKey)}
          </Label>
          <div className="relative">
            <Input
              id="userSearch"
              value={userSearch}
              onFocus={() => setIsUserDropdownOpen(true)}
              onBlur={() => {
                setTimeout(() => setIsUserDropdownOpen(false), 150);
              }}
              onChange={(e) => {
                setUserSearch(e.target.value);
                setIsUserDropdownOpen(true);
                if (selectedUserId) {
                  form.setValue("userId", "", { shouldValidate: true });
                }
              }}
              placeholder={t(formConfig.user.searchPlaceholderKey)}
              disabled={isLoading}
              autoComplete="off"
            />

            {isUserDropdownOpen && (
              <div className="absolute z-30 mt-1 max-h-56 w-full overflow-y-auto rounded-md border bg-background shadow-md">
                {userOptionsLoading ? (
                  <div className="px-3 py-2 text-sm text-muted-foreground">
                    {t("common.loading")}
                  </div>
                ) : userOptions.length === 0 ? (
                  <div className="px-3 py-2 text-sm text-muted-foreground">
                    {t(formConfig.user.noResultsKey)}
                  </div>
                ) : (
                  userOptions.map((user) => {
                    const label = `${user.loginId}${user.email ? ` (${user.email})` : ""}`;

                    return (
                      <button
                        type="button"
                        key={user.id}
                        className={cn(
                          "block w-full px-3 py-2 text-left text-sm hover:bg-muted",
                          selectedUserId === user.id && "bg-muted",
                        )}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          form.setValue("userId", user.id, { shouldValidate: true });
                          setUserSearch(label);
                          setIsUserDropdownOpen(false);
                        }}
                      >
                        {label}
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>
          {!selectedUserId && userOptions.length === 0 && !userOptionsLoading && (
            <p className="text-xs text-muted-foreground">
              {t(formConfig.user.noResultsKey)}
            </p>
          )}
          <p className="text-xs text-muted-foreground">{t(formConfig.user.hintKey)}</p>
          {form.formState.errors.userId && (
            <p className="text-sm text-destructive">
              {form.formState.errors.userId.message}
            </p>
          )}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="fullName" className="text-sm font-medium">
          {t(formConfig.fullName.labelKey)}
        </Label>
        <Input
          id="fullName"
          placeholder={t(formConfig.fullName.placeholderKey)}
          {...form.register("fullName")}
          disabled={isLoading}
        />
        {form.formState.errors.fullName && (
          <p className="text-sm text-destructive">
            {form.formState.errors.fullName.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="gender" className="text-sm font-medium">
          {t(formConfig.gender.labelKey)}
        </Label>
        <Select
          value={form.watch("gender")}
          onValueChange={(value) =>
            form.setValue("gender", value as LecturerFormData["gender"])
          }
          disabled={isLoading}
        >
          <SelectTrigger className="h-10 w-full">
            <SelectValue placeholder={t(formConfig.gender.placeholderKey)} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="MALE">{t(formConfig.gender.maleLabelKey)}</SelectItem>
            <SelectItem value="FEMALE">
              {t(formConfig.gender.femaleLabelKey)}
            </SelectItem>
          </SelectContent>
        </Select>
        {form.formState.errors.gender && (
          <p className="text-sm text-destructive">
            {form.formState.errors.gender.message}
          </p>
        )}
      </div>

      {showFacultySelector && (
        <div className="space-y-2">
          <Label htmlFor="faculty" className="text-sm font-medium">
            {t(formConfig.faculty.labelKey)}
          </Label>
          <Select
            value={selectedFacultyId || ""}
            onValueChange={(value) => onFacultyChange?.(value)}
            disabled={isLoading || isLoadingFaculties}
          >
            <SelectTrigger className="h-10 w-full">
              <SelectValue placeholder={t(formConfig.faculty.placeholderKey)} />
            </SelectTrigger>
            <SelectContent>
              {facultyOptions.map((faculty) => (
                <SelectItem key={faculty.id} value={faculty.id}>
                  {faculty.code} - {faculty.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            {t(formConfig.faculty.hintKey)}
          </p>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="studyProgramId" className="text-sm font-medium">
          {t(formConfig.studyProgram.labelKey)}
        </Label>
        <Select
          value={form.watch("studyProgramId")}
          onValueChange={(value) =>
            form.setValue("studyProgramId", value as LecturerFormData["studyProgramId"], { shouldValidate: false })
          }
          disabled={isStudyProgramDisabled}
        >
          <SelectTrigger className="h-10 w-full">
            <SelectValue placeholder={t(formConfig.studyProgram.placeholderKey)} />
          </SelectTrigger>
          <SelectContent>
            {studyProgramOptions.map((studyProgram) => (
              <SelectItem key={studyProgram.id} value={studyProgram.id}>
                {studyProgram.code} - {studyProgram.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {showFacultySelector && !selectedFacultyId && (
          <p className="text-xs text-muted-foreground">
            {t(formConfig.studyProgram.facultyFirstHintKey)}
          </p>
        )}
        {form.formState.errors.studyProgramId && (
          <p className="text-sm text-destructive">
            {form.formState.errors.studyProgramId.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="nidn" className="text-sm font-medium">
          {t(formConfig.nidn.labelKey)}
        </Label>
        <Input
          id="nidn"
          placeholder={t(formConfig.nidn.placeholderKey)}
          {...form.register("nidn")}
          disabled={isLoading}
        />
        {form.formState.errors.nidn && (
          <p className="text-sm text-destructive">
            {form.formState.errors.nidn.message}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => form.reset(defaultValues || EMPTY_VALUES)}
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
