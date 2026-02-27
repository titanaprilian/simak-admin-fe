import {
  BookOpen,
  IdCard,
  Mail,
  Pencil,
  Plus,
  Search,
  User,
  Users,
} from "lucide-react";

export const lecturerManagementConfig = {
  pageTitleKey: "lecturer.pageTitle",
  descriptionKey: "lecturer.description",
  filterDescriptionKey: "lecturer.filterDescription",
  searchPlaceholderKey: "lecturer.searchPlaceholder",
  avatarIcon: Users,
  viewFields: [
    {
      labelKey: "lecturer.fields.fullName",
      value: "fullName",
      icon: User,
    },
    {
      labelKey: "lecturer.fields.gender",
      value: "gender",
      icon: Users,
    },
    {
      labelKey: "lecturer.fields.nidn",
      value: "nidn",
      icon: IdCard,
    },
    {
      labelKey: "lecturer.fields.studyProgram",
      value: "studyProgram",
      icon: BookOpen,
    },
    {
      labelKey: "lecturer.fields.email",
      value: "email",
      icon: Mail,
    },
  ],
  dialog: {
    add: {
      icon: Plus,
      titleKey: "lecturer.add.title",
      descriptionKey: "lecturer.add.description",
    },
    edit: {
      icon: Pencil,
      titleKey: "lecturer.edit.title",
      descriptionKey: "lecturer.edit.description",
    },
    view: {
      icon: Search,
      titleKey: "lecturer.view.title",
      descriptionKey: "lecturer.view.description",
    },
  },
  delete: {
    titleKey: "lecturer.delete.title",
    descriptionKey: "lecturer.delete.description",
    confirmButtonKey: "lecturer.delete.confirmButton",
  },
  form: {
    faculty: {
      labelKey: "lecturer.form.faculty.label",
      placeholderKey: "lecturer.form.faculty.placeholder",
      hintKey: "lecturer.form.faculty.hint",
    },
    fullName: {
      labelKey: "lecturer.form.fullName.label",
      placeholderKey: "lecturer.form.fullName.placeholder",
    },
    user: {
      labelKey: "lecturer.form.user.label",
      searchPlaceholderKey: "lecturer.form.user.searchPlaceholder",
      placeholderKey: "lecturer.form.user.placeholder",
      hintKey: "lecturer.form.user.hint",
      noResultsKey: "lecturer.form.user.noResults",
    },
    gender: {
      labelKey: "lecturer.form.gender.label",
      placeholderKey: "lecturer.form.gender.placeholder",
      maleLabelKey: "lecturer.form.gender.male",
      femaleLabelKey: "lecturer.form.gender.female",
    },
    studyProgram: {
      labelKey: "lecturer.form.studyProgram.label",
      placeholderKey: "lecturer.form.studyProgram.placeholder",
      facultyFirstHintKey: "lecturer.form.studyProgram.facultyFirstHint",
    },
    nidn: {
      labelKey: "lecturer.form.nidn.label",
      placeholderKey: "lecturer.form.nidn.placeholder",
    },
    resetButton: "lecturer.form.resetButton",
    saveButton: "lecturer.form.saveButton",
    savingText: "lecturer.form.savingText",
  },
  table: {
    no: "lecturer.table.no",
    fullName: "lecturer.table.fullName",
    gender: "lecturer.table.gender",
    nidn: "lecturer.table.nidn",
    studyProgram: "lecturer.table.studyProgram",
    createdAt: "lecturer.table.createdAt",
    actions: "lecturer.table.actions",
    noResults: "lecturer.table.noResults",
  },
  pagination: {
    showingKey: "lecturer.pagination.showing",
    rowsKey: "lecturer.pagination.rows",
  },
};
