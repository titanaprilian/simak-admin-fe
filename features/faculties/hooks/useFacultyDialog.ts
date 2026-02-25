"use client";

import { useState, useCallback, useMemo } from "react";
import { Faculty, FacultyDialogMode } from "../types";

export const useFacultyDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<FacultyDialogMode>("add");
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);
  const [isFilterVisible, setIsFilterVisible] = useState(false);

  const openAdd = useCallback(() => {
    setMode("add");
    setSelectedFaculty(null);
    setIsOpen(true);
  }, []);

  const openEdit = useCallback((faculty: Faculty) => {
    setMode("edit");
    setSelectedFaculty(faculty);
    setIsOpen(true);
  }, []);

  const openView = useCallback((faculty: Faculty) => {
    setMode("view");
    setSelectedFaculty(faculty);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => setSelectedFaculty(null), 200);
  }, []);

  const openFilter = useCallback(() => {
    setIsFilterVisible(true);
  }, []);

  const closeFilter = useCallback(() => {
    setIsFilterVisible(false);
  }, []);

  const title = useMemo(() => {
    switch (mode) {
      case "add":
        return "Tambah Faculty";
      case "edit":
        return "Edit Faculty";
      case "view":
        return "Detail Faculty";
      default:
        return "";
    }
  }, [mode]);

  const formData = useMemo(
    () => ({
      code: selectedFaculty?.code ?? "",
      name: selectedFaculty?.name ?? "",
    }),
    [selectedFaculty],
  );

  return {
    isOpen,
    mode,
    selectedFaculty,
    title,
    formData,
    openAdd,
    openEdit,
    openView,
    close,
    isFilterVisible,
    openFilter,
    closeFilter,
  };
};
