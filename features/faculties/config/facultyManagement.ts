/**
 * Faculty management page configuration.
 */
import {
  Building2,
  Plus,
  Pencil,
  Search,
} from "lucide-react";

export const facultyManagementConfig = {
  pageTitleKey: "faculty.pageTitle",
  descriptionKey: "faculty.description",
  label: "faculty",
  filterDescriptionKey: "faculty.filterDescription",
  searchPlaceholderKey: "faculty.searchPlaceholder",
  avatarIcon: Building2,
  viewFields: [
    {
      labelKey: "faculty.fields.code",
      value: "code",
      icon: Building2,
    },
    {
      labelKey: "faculty.fields.name",
      value: "name",
      icon: Building2,
    },
    {
      labelKey: "faculty.fields.description",
      value: "description",
      icon: Building2,
    },
  ],
  dialog: {
    add: {
      icon: Plus,
      titleKey: "faculty.add.title",
      descriptionKey: "faculty.add.description",
    },
    edit: {
      icon: Pencil,
      titleKey: "faculty.edit.title",
      descriptionKey: "faculty.edit.description",
    },
    view: {
      icon: Search,
      titleKey: "faculty.view.title",
      descriptionKey: "faculty.view.description",
    },
  },
  delete: {
    titleKey: "faculty.delete.title",
    descriptionKey: "faculty.delete.description",
    confirmButtonKey: "faculty.delete.confirmButton",
  },
  pagination: {
    showingKey: "faculty.pagination.showing",
    rowsKey: "faculty.pagination.rows",
  },
  form: {
    code: {
      labelKey: "faculty.form.code.label",
      placeholderKey: "faculty.form.code.placeholder",
    },
    name: {
      labelKey: "faculty.form.name.label",
      placeholderKey: "faculty.form.name.placeholder",
    },
    description: {
      labelKey: "faculty.form.description.label",
      placeholderKey: "faculty.form.description.placeholder",
    },
    resetButton: "faculty.form.resetButton",
    saveButton: "faculty.form.saveButton",
    savingText: "faculty.form.savingText",
  },
  table: {
    no: "faculty.table.no",
    code: "faculty.table.code",
    name: "faculty.table.name",
    createdAt: "faculty.table.createdAt",
    actions: "faculty.table.actions",
    noResults: "faculty.table.noResults",
  },
};
