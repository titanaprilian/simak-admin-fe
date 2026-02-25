"use client";

import { useState, useCallback } from "react";
import { Faculty } from "../types";

export const useDeleteDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);

  const openDelete = useCallback((faculty: Faculty) => {
    setSelectedFaculty(faculty);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setSelectedFaculty(null);
  }, []);

  return {
    isOpen,
    selectedFaculty,
    openDelete,
    close,
  };
};
