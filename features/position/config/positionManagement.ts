import { Briefcase, User, Pencil, Search, Plus } from "lucide-react";

export const positionManagementConfig = {
  pageTitleKey: "position.pageTitle",
  descriptionKey: "position.description",
  filterDescriptionKey: "position.filterDescription",
  searchPlaceholderKey: "position.searchPlaceholder",
  avatarIcon: Briefcase,
  dialog: {
    add: {
      icon: Plus,
      titleKey: "position.add.title",
      descriptionKey: "position.add.description",
    },
    edit: {
      icon: Pencil,
      titleKey: "position.edit.title",
      descriptionKey: "position.edit.description",
    },
    view: {
      icon: Search,
      titleKey: "position.view.title",
      descriptionKey: "position.view.description",
    },
  },
  delete: {
    titleKey: "position.delete.title",
    descriptionKey: "position.delete.description",
    confirmButtonKey: "position.delete.confirmButton",
  },
  form: {
    name: {
      labelKey: "position.form.name.label",
      placeholderKey: "position.form.name.placeholder",
    },
    scopeType: {
      labelKey: "position.form.scopeType.label",
      placeholderKey: "position.form.scopeType.placeholder",
      facultyKey: "position.form.scopeType.faculty",
      studyProgramKey: "position.form.scopeType.studyProgram",
    },
    isSingleSeat: {
      labelKey: "position.form.isSingleSeat.label",
    },
    resetButton: "position.form.resetButton",
    saveButton: "position.form.saveButton",
    savingText: "position.form.savingText",
  },
  table: {
    no: "position.table.no",
    name: "position.table.name",
    scopeType: "position.table.scopeType",
    isSingleSeat: "position.table.isSingleSeat",
    createdAt: "position.table.createdAt",
    actions: "position.table.actions",
    noResults: "position.table.noResults",
  },
  pagination: {
    showingKey: "position.pagination.showing",
    rowsKey: "position.pagination.rows",
  },
  filters: {
    allScopeTypes: "position.filters.allScopeTypes",
    scopeTypePlaceholder: "position.filters.scopeTypePlaceholder",
  },
};
