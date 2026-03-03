import { Calendar, Clock, GraduationCap } from "lucide-react";

export const academicTermManagementConfig = {
  pageTitleKey: "academicTerm.pageTitle",
  descriptionKey: "academicTerm.description",
  filterDescriptionKey: "academicTerm.filterDescription",
  searchPlaceholderKey: "academicTerm.searchPlaceholder",
  avatarIcon: Calendar,
  viewFields: [
    {
      labelKey: "academicTerm.fields.academicYear",
      value: "academicYear",
      icon: GraduationCap,
    },
    {
      labelKey: "academicTerm.fields.termType",
      value: "termType",
      icon: Clock,
    },
    {
      labelKey: "academicTerm.fields.termOrder",
      value: "termOrder",
      icon: Clock,
    },
    {
      labelKey: "academicTerm.fields.startDate",
      value: "startDate",
      icon: Calendar,
    },
    {
      labelKey: "academicTerm.fields.endDate",
      value: "endDate",
      icon: Calendar,
    },
    {
      labelKey: "academicTerm.fields.isActive",
      value: "isActive",
      icon: Calendar,
    },
  ],
  table: {
    noKey: "academicTerm.table.no",
    academicYearKey: "academicTerm.table.academicYear",
    termTypeKey: "academicTerm.table.termType",
    termOrderKey: "academicTerm.table.termOrder",
    termOrderTooltipKey: "academicTerm.table.termOrderTooltip",
    startDateKey: "academicTerm.table.startDate",
    endDateKey: "academicTerm.table.endDate",
    isActiveKey: "academicTerm.table.isActive",
    isActiveValueKey: "academicTerm.table.isActiveValue",
    isInactiveValueKey: "academicTerm.table.isInactiveValue",
    actionsKey: "academicTerm.table.actions",
    noResultsKey: "academicTerm.table.noResults",
    allStatusKey: "academicTerm.table.allStatus",
  },
  dialogs: {
    add: {
      titleKey: "academicTerm.add.title",
      descriptionKey: "academicTerm.add.description",
    },
    edit: {
      titleKey: "academicTerm.edit.title",
      descriptionKey: "academicTerm.edit.description",
    },
    view: {
      titleKey: "academicTerm.view.title",
      descriptionKey: "academicTerm.view.description",
    },
    delete: {
      titleKey: "academicTerm.delete.title",
      descriptionKey: "academicTerm.delete.description",
      confirmButtonKey: "academicTerm.delete.confirmButton",
    },
  },
  form: {
    academicYear: {
      labelKey: "academicTerm.form.academicYear.label",
      placeholderKey: "academicTerm.form.academicYear.placeholder",
    },
    termType: {
      labelKey: "academicTerm.form.termType.label",
      placeholderKey: "academicTerm.form.termType.placeholder",
    },
    termOrder: {
      labelKey: "academicTerm.form.termOrder.label",
      placeholderKey: "academicTerm.form.termOrder.placeholder",
      tooltipKey: "academicTerm.form.termOrder.tooltip",
    },
    startDate: {
      labelKey: "academicTerm.form.startDate.label",
      placeholderKey: "academicTerm.form.startDate.placeholder",
    },
    endDate: {
      labelKey: "academicTerm.form.endDate.label",
      placeholderKey: "academicTerm.form.endDate.placeholder",
    },
    isActive: {
      labelKey: "academicTerm.form.isActive.label",
    },
    activeWarningKey: "academicTerm.form.activeWarning",
    resetButton: "academicTerm.form.resetButton",
    saveButton: "academicTerm.form.saveButton",
    savingText: "academicTerm.form.savingText",
  },
  pagination: {
    showingKey: "academicTerm.pagination.showing",
    rowsKey: "academicTerm.pagination.rows",
  },
  termTypes: {
    GANJIL: "Ganjil",
    GENAP: "Genap",
  },
};
