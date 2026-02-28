import { BookOpen, Building2, Pencil, Plus, Search } from "lucide-react";

export const studyProgramManagementConfig = {
  pageTitleKey: "studyProgram.pageTitle",
  descriptionKey: "studyProgram.description",
  filterDescriptionKey: "studyProgram.filterDescription",
  searchPlaceholderKey: "studyProgram.searchPlaceholder",
  avatarIcon: BookOpen,
  viewFields: [
    {
      labelKey: "studyProgram.fields.code",
      value: "code",
      icon: BookOpen,
    },
    {
      labelKey: "studyProgram.fields.name",
      value: "name",
      icon: BookOpen,
    },
    {
      labelKey: "studyProgram.fields.faculty",
      value: "faculty",
      icon: Building2,
    },
    {
      labelKey: "studyProgram.fields.educationalProgram",
      value: "educationalProgram",
      icon: BookOpen,
    },
    {
      labelKey: "studyProgram.fields.description",
      value: "description",
      icon: BookOpen,
    },
  ],
  dialog: {
    add: {
      icon: Plus,
      titleKey: "studyProgram.add.title",
      descriptionKey: "studyProgram.add.description",
    },
    edit: {
      icon: Pencil,
      titleKey: "studyProgram.edit.title",
      descriptionKey: "studyProgram.edit.description",
    },
    view: {
      icon: Search,
      titleKey: "studyProgram.view.title",
      descriptionKey: "studyProgram.view.description",
    },
  },
  delete: {
    titleKey: "studyProgram.delete.title",
    descriptionKey: "studyProgram.delete.description",
    confirmButtonKey: "studyProgram.delete.confirmButton",
  },
  form: {
    faculty: {
      labelKey: "studyProgram.form.faculty.label",
      placeholderKey: "studyProgram.form.faculty.placeholder",
    },
    educationalProgram: {
      labelKey: "studyProgram.form.educationalProgram.label",
      placeholderKey: "studyProgram.form.educationalProgram.placeholder",
    },
    code: {
      labelKey: "studyProgram.form.code.label",
      placeholderKey: "studyProgram.form.code.placeholder",
      hintKey: "studyProgram.form.code.hint",
    },
    name: {
      labelKey: "studyProgram.form.name.label",
      placeholderKey: "studyProgram.form.name.placeholder",
    },
    description: {
      labelKey: "studyProgram.form.description.label",
      placeholderKey: "studyProgram.form.description.placeholder",
    },
    resetButton: "studyProgram.form.resetButton",
    saveButton: "studyProgram.form.saveButton",
    savingText: "studyProgram.form.savingText",
  },
  table: {
    no: "studyProgram.table.no",
    code: "studyProgram.table.code",
    name: "studyProgram.table.name",
    faculty: "studyProgram.table.faculty",
    createdAt: "studyProgram.table.createdAt",
    actions: "studyProgram.table.actions",
    noResults: "studyProgram.table.noResults",
  },
  pagination: {
    showingKey: "studyProgram.pagination.showing",
    rowsKey: "studyProgram.pagination.rows",
  },
};
