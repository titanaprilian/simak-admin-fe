import {
  BookOpen,
  GraduationCap,
  Calendar,
  Users,
  User,
  Folder,
} from "lucide-react";

export const academicClassManagementConfig = {
  pageTitleKey: "academicClass.pageTitle",
  descriptionKey: "academicClass.description",
  filterDescriptionKey: "academicClass.filterDescription",
  searchPlaceholderKey: "academicClass.searchPlaceholder",
  yearPlaceholderKey: "academicClass.yearPlaceholder",
  avatarIcon: BookOpen,
  viewFields: [
    {
      labelKey: "academicClass.fields.studyProgram",
      value: "studyProgram",
      icon: GraduationCap,
    },
    {
      labelKey: "academicClass.fields.enrollmentYear",
      value: "enrollmentYear",
      icon: Calendar,
    },
    {
      labelKey: "academicClass.fields.capacity",
      value: "capacity",
      icon: Users,
    },
    {
      labelKey: "academicClass.fields.advisorLecturer",
      value: "advisorLecturer",
      icon: User,
    },
  ],
  table: {
    noKey: "academicClass.table.no",
    nameKey: "academicClass.table.name",
    studyProgramKey: "academicClass.table.studyProgram",
    enrollmentYearKey: "academicClass.table.enrollmentYear",
    capacityKey: "academicClass.table.capacity",
    advisorLecturerKey: "academicClass.table.advisorLecturer",
    createdAtKey: "academicClass.table.createdAt",
    actionsKey: "academicClass.table.actions",
    noResultsKey: "academicClass.table.noResults",
  },
  dialogs: {
    add: {
      titleKey: "academicClass.add.title",
      descriptionKey: "academicClass.add.description",
    },
    edit: {
      titleKey: "academicClass.edit.title",
      descriptionKey: "academicClass.edit.description",
    },
    view: {
      titleKey: "academicClass.view.title",
      descriptionKey: "academicClass.view.description",
    },
    delete: {
      titleKey: "academicClass.delete.title",
      descriptionKey: "academicClass.delete.description",
      confirmButtonKey: "academicClass.delete.confirmButton",
    },
    bulkCreate: {
      titleKey: "academicClass.bulkCreate.title",
      descriptionKey: "academicClass.bulkCreate.description",
    },
  },
  form: {
    name: {
      labelKey: "academicClass.form.name.label",
      placeholderKey: "academicClass.form.name.placeholder",
    },
    studyProgram: {
      labelKey: "academicClass.form.studyProgram.label",
      placeholderKey: "academicClass.form.studyProgram.placeholder",
    },
    enrollmentYear: {
      labelKey: "academicClass.form.enrollmentYear.label",
      placeholderKey: "academicClass.form.enrollmentYear.placeholder",
    },
    capacity: {
      labelKey: "academicClass.form.capacity.label",
      placeholderKey: "academicClass.form.capacity.placeholder",
    },
    advisorLecturer: {
      labelKey: "academicClass.form.advisorLecturer.label",
      placeholderKey: "academicClass.form.advisorLecturer.placeholder",
    },
    resetButton: "academicClass.form.resetButton",
    saveButton: "academicClass.form.saveButton",
    savingText: "academicClass.form.savingText",
    bulkCreate: {
      totalClassesKey: "academicClass.bulkCreate.totalClasses",
      totalClassesHintKey: "academicClass.bulkCreate.totalClassesHint",
    },
  },
  pagination: {
    showingKey: "academicClass.pagination.showing",
    rowsKey: "academicClass.pagination.rows",
  },
};
