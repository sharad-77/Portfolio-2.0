"use client";

import { useCallback, useEffect, useState } from "react";

type CommandPaletteState = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
};

function useCommandPalette(): CommandPaletteState {
  const [isOpen, setIsOpen] = useState(false);

  const onOpen = useCallback(() => setIsOpen(true), []);
  const onClose = useCallback(() => setIsOpen(false), []);
  const onToggle = useCallback(() => setIsOpen((previous) => !previous), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        onToggle();
      }
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, onToggle]);

  return { isOpen, setIsOpen, onOpen, onClose, onToggle };
}

export { useCommandPalette };
